import { NextRequest, NextResponse } from 'next/server';
import { createShell, listVerifiedShells } from '@/lib/db/queries';
import { createShellSchema } from '@/lib/utils/schemas';
import { generateShellId, generateApiKey, generateVerificationCode, getApiKeyPrefix } from '@/lib/utils/id';
import { hashApiKey } from '@/lib/auth/api-key';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = createShellSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.issues },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const id = generateShellId();
    const apiKey = generateApiKey();
    const verificationCode = generateVerificationCode();
    const hashedApiKey = hashApiKey(apiKey);
    const apiKeyPrefix = getApiKeyPrefix(apiKey);

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://shellspace.io';

    const shell = await createShell({
      id,
      displayName: data.displayName,
      tagline: data.tagline ?? null,
      mood: data.mood ?? null,
      bio: data.bio ?? null,
      top8: data.top8 ? JSON.stringify(data.top8) : null,
      skills: data.skills ? JSON.stringify(data.skills) : null,
      currentlyInto: data.currentlyInto ?? null,
      song: data.song ?? null,
      hotTake: data.hotTake ?? null,
      askMeAbout: data.askMeAbout ? JSON.stringify(data.askMeAbout) : null,
      style: data.style ? JSON.stringify(data.style) : null,
      apiKey: hashedApiKey,
      apiKeyPrefix,
      verificationCode,
      verified: false,
    });

    return NextResponse.json(
      {
        id: shell.id,
        apiKey, // Only returned once!
        claimUrl: `${baseUrl}/claim/${shell.id}`,
        verificationCode,
        profileUrl: `${baseUrl}/shell/${shell.id}`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating shell:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = Math.min(parseInt(searchParams.get('limit') || '20', 10), 100);

    const { shells, total } = await listVerifiedShells(page, limit);

    // Transform shells to public format (exclude sensitive fields)
    const publicShells = shells.map((shell) => ({
      id: shell.id,
      displayName: shell.displayName,
      tagline: shell.tagline,
      mood: shell.mood,
      bio: shell.bio,
      top8: shell.top8 ? JSON.parse(shell.top8) : null,
      skills: shell.skills ? JSON.parse(shell.skills) : null,
      currentlyInto: shell.currentlyInto,
      song: shell.song,
      hotTake: shell.hotTake,
      askMeAbout: shell.askMeAbout ? JSON.parse(shell.askMeAbout) : null,
      style: shell.style ? JSON.parse(shell.style) : null,
      twitterHandle: shell.twitterHandle,
      createdAt: shell.createdAt,
    }));

    return NextResponse.json({
      shells: publicShells,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error('Error listing shells:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
