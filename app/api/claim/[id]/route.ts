import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth/auth';
import { getShellById, verifyShell } from '@/lib/db/queries';
import { postVerificationTweet, getTwitterUser } from '@/lib/twitter/verification';

type RouteParams = { params: Promise<{ id: string }> };

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    // Get authenticated session
    const session = await auth();

    if (!session || !session.accessToken) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    // Get the shell
    const shell = await getShellById(id);

    if (!shell) {
      return NextResponse.json(
        { error: 'Shell not found' },
        { status: 404 }
      );
    }

    if (shell.verified) {
      return NextResponse.json(
        { error: 'Shell already verified' },
        { status: 400 }
      );
    }

    // Get Twitter user info
    const twitterUser = await getTwitterUser(session.accessToken);

    if (!twitterUser) {
      return NextResponse.json(
        { error: 'Failed to get Twitter user info' },
        { status: 500 }
      );
    }

    // Post verification tweet
    const tweetResult = await postVerificationTweet(
      session.accessToken,
      shell.id
    );

    if (!tweetResult.success) {
      return NextResponse.json(
        { error: tweetResult.error || 'Failed to post verification tweet' },
        { status: 500 }
      );
    }

    // Mark shell as verified
    const updatedShell = await verifyShell(id, twitterUser.username);

    if (!updatedShell) {
      return NextResponse.json(
        { error: 'Failed to update shell' },
        { status: 500 }
      );
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://shellspace.io';

    return NextResponse.json({
      success: true,
      profileUrl: `${baseUrl}/shell/${id}`,
      twitterHandle: twitterUser.username,
    });
  } catch (error) {
    console.error('Error claiming shell:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
