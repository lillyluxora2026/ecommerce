import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

function getResendConfig() {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail =
    process.env.AUTH_EMAIL_FROM ||
    process.env.CUSTOMER_EMAIL_FROM ||
    process.env.ORDER_EMAIL_FROM ||
    process.env.RESEND_FROM_EMAIL ||
    'onboarding@resend.dev';

  if (!apiKey) {
    return null;
  }

  return { apiKey, fromEmail };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function getStoreMailContext() {
  const { data } = await supabaseAdmin
    .from('app_settings')
    .select('store_name, store_email')
    .single();

  return {
    storeName: data?.store_name || 'Lily Luxora',
    storeEmail: data?.store_email || null,
  };
}

function buildAuthOtpHtml({
  storeName,
  storeEmail,
  otp,
  isNewUser,
}: {
  storeName: string;
  storeEmail: string | null;
  otp: string;
  isNewUser: boolean;
}) {
  const heading = isNewUser ? `Welcome to ${storeName}` : `Sign in to ${storeName}`;
  const intro = isNewUser
    ? 'Use the verification code below to complete your sign up and set up your account.'
    : 'Use the verification code below to sign in to your account.';

  return `
    <div style="background:#F9F7F0;padding:40px 16px;font-family:Arial,sans-serif;color:#271D1E;">
      <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid rgba(185,154,100,0.45);border-radius:24px;overflow:hidden;">
        <div style="background:#863D46;padding:28px 32px;color:#F9F7F0;text-align:center;">
          <div style="font-size:11px;letter-spacing:3px;text-transform:uppercase;opacity:0.9;">${escapeHtml(storeName)}</div>
          <h1 style="margin:12px 0 0;font-size:26px;line-height:1.25;font-weight:600;">${escapeHtml(heading)}</h1>
        </div>
        <div style="padding:32px;text-align:center;">
          <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#5D4A4B;">${escapeHtml(intro)}</p>
          <div style="display:inline-block;padding:16px 28px;border-radius:16px;background:#F9F7F0;border:1px solid #B99A64;font-size:32px;font-weight:700;letter-spacing:8px;color:#271D1E;">
            ${escapeHtml(otp)}
          </div>
          <p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#7D686A;">
            If you did not request this code, you can safely ignore this email.
          </p>
          ${
            storeEmail
              ? `<p style="margin:12px 0 0;font-size:13px;color:#7D686A;">Need help? Contact ${escapeHtml(storeEmail)}.</p>`
              : ''
          }
        </div>
      </div>
    </div>
  `;
}

function buildAuthOtpText({
  storeName,
  storeEmail,
  otp,
  isNewUser,
}: {
  storeName: string;
  storeEmail: string | null;
  otp: string;
  isNewUser: boolean;
}) {
  const action = isNewUser ? 'complete your sign up' : 'sign in';
  return [
    `${storeName}`,
    '',
    `Your verification code to ${action} is: ${otp}`,
    '',
    'If you did not request this code, you can safely ignore this email.',
    storeEmail ? `Need help? Contact ${storeEmail}.` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export async function sendAuthOtpEmail(email: string) {
  const config = getResendConfig();
  if (!config) {
    throw new Error('Email service is not configured. Set RESEND_API_KEY.');
  }

  const normalizedEmail = email.trim().toLowerCase();

  const { data: linkData, error: linkError } = await supabaseAdmin.auth.admin.generateLink({
    type: 'magiclink',
    email: normalizedEmail,
  });

  if (linkError) {
    throw new Error(linkError.message || 'Could not generate verification code.');
  }

  const otp = linkData.properties?.email_otp;
  if (!otp) {
    throw new Error('Verification code was not generated.');
  }

  const isNewUser = linkData.properties?.verification_type === 'signup';
  const store = await getStoreMailContext();

  const subject = isNewUser
    ? `Welcome to ${store.storeName} — Your verification code`
    : `Your ${store.storeName} sign-in code`;

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: `${store.storeName} <${config.fromEmail}>`,
      to: [normalizedEmail],
      reply_to: store.storeEmail || undefined,
      subject,
      html: buildAuthOtpHtml({
        storeName: store.storeName,
        storeEmail: store.storeEmail,
        otp,
        isNewUser,
      }),
      text: buildAuthOtpText({
        storeName: store.storeName,
        storeEmail: store.storeEmail,
        otp,
        isNewUser,
      }),
    }),
  });

  const result = (await response.json()) as { id?: string; message?: string };
  if (!response.ok) {
    throw new Error(result.message || 'Failed to send verification email via Resend.');
  }

  return {
    otpLength: otp.length,
    isNewUser,
    deliveryId: result.id || null,
  };
}
