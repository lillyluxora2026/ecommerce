import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

type HeartbeatBody = {
  sessionId?: string;
  path?: string;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => null)) as HeartbeatBody | null;
    const sessionId = typeof body?.sessionId === 'string' ? body.sessionId.trim().slice(0, 80) : '';
    const currentPath = typeof body?.path === 'string' ? body.path.trim().slice(0, 200) : '/';

    if (!sessionId) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const nowIso = new Date().toISOString();
    const { error } = await supabaseAdmin
      .from('live_visitors')
      .upsert(
        {
          session_id: sessionId,
          current_path: currentPath || '/',
          last_seen_at: nowIso,
        },
        { onConflict: 'session_id' }
      );

    if (error) {
      // Fail silently if migration hasn't been run yet so storefront is never impacted
      return NextResponse.json({ ok: false }, { status: 200 });
    }

    // Periodically prune stale visitor rows older than 24h (~5% of heartbeats)
    if (Math.random() < 0.05) {
      const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
      void supabaseAdmin.from('live_visitors').delete().lt('last_seen_at', cutoff);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
