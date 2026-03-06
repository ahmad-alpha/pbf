import { NextRequest, NextResponse } from 'next/server';
import { generateVerificationCode, sendVerificationEmail } from '@/lib/emailService';
import { storeVerificationCode, isEmailRegistered } from '@/lib/verificationStore';
import { isUserRegistered } from '@/lib/userDatabase';

export async function POST(request: NextRequest) {
  try {
    const { email, isSignup } = await request.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Valid email is required' },
        { status: 400 }
      );
    }

    const lowerEmail = email.toLowerCase();
    const userExists = isUserRegistered(lowerEmail);

    // For signup flow, reject if account already exists
    if (isSignup && userExists) {
      return NextResponse.json(
        { 
          error: 'An account with this email already exists. Please sign in instead.',
          isNewAccount: false 
        },
        { status: 400 }
      );
    }

    // For signup, only allow new accounts
    const isNewAccount = !userExists;

    // Generate verification code
    const code = generateVerificationCode();

    // Store verification code (mark as signup only if isSignup is true)
    const stored = storeVerificationCode(lowerEmail, code, isNewAccount && isSignup);

    if (!stored) {
      return NextResponse.json(
        { error: 'Failed to process request' },
        { status: 500 }
      );
    }

    // Send verification email
    const sendResult = await sendVerificationEmail(lowerEmail, code);

    if (!sendResult.success) {
      return NextResponse.json(
        { error: 'Failed to send verification email' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Verification code sent to email',
      email: lowerEmail,
      isNewAccount,
      expiresIn: '10 minutes',
      previewUrl: sendResult.previewUrl || null,
    });
  } catch (error) {
    console.error('Error in send verification code:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
