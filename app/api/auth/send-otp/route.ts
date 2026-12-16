import { NextResponse } from 'next/server';
import { sendAuthOtpEmail } from '@/lib/server/auth-email';

type SendOtpBody = {
  email?: string;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => null)) as SendOtpBody | null;
    const email = body?.email?.trim().toLowerCase() ?? '';

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const result = await sendAuthOtpEmail(email);

    return NextResponse.json({
      success: true,
      otpLength: result.otpLength,
      isNewUser: result.isNewUser,
    });
  } catch (err: unknown) {
    console.error('Send OTP error:', err);
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : 'Failed to send login code.',
      },
      { status: 500 }
    );
  }
}
