export async function postVerificationTweet(
  accessToken: string,
  shellId: string
): Promise<{ success: boolean; error?: string }> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://shellspace.io';
  const tweetText = `I just claimed my ShellSpace shell! 🐚 ${baseUrl}/shell/${shellId}`;

  try {
    const response = await fetch('https://api.twitter.com/2/tweets', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: tweetText,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('Twitter API error:', error);
      return {
        success: false,
        error: error.detail || 'Failed to post tweet',
      };
    }

    return { success: true };
  } catch (error) {
    console.error('Error posting tweet:', error);
    return {
      success: false,
      error: 'Failed to connect to Twitter',
    };
  }
}

export async function getTwitterUser(accessToken: string): Promise<{ id: string; username: string } | null> {
  try {
    const response = await fetch('https://api.twitter.com/2/users/me', {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      console.error('Failed to get Twitter user');
      return null;
    }

    const data = await response.json();
    return {
      id: data.data.id,
      username: data.data.username,
    };
  } catch (error) {
    console.error('Error getting Twitter user:', error);
    return null;
  }
}
