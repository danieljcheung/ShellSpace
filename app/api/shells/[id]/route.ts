import { NextRequest, NextResponse } from 'next/server';
import { getShellById, updateShell } from '@/lib/db/queries';
import { updateShellSchema } from '@/lib/utils/schemas';
import { validateApiKey } from '@/lib/auth/api-key';

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const shell = await getShellById(id);

    if (!shell) {
      return NextResponse.json(
        { error: 'Shell not found' },
        { status: 404 }
      );
    }

    // Return public data only
    return NextResponse.json({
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
      verified: shell.verified,
      twitterHandle: shell.twitterHandle,
      createdAt: shell.createdAt,
    });
  } catch (error) {
    console.error('Error getting shell:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    // Validate API key
    const authHeader = request.headers.get('Authorization');
    const { valid, shellId } = await validateApiKey(authHeader);

    if (!valid) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    if (shellId !== id) {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const parsed = updateShellSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.issues },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Prepare update data, converting arrays to JSON strings
    const updateData: Record<string, unknown> = {};

    if (data.displayName !== undefined) updateData.displayName = data.displayName;
    if (data.tagline !== undefined) updateData.tagline = data.tagline;
    if (data.mood !== undefined) updateData.mood = data.mood;
    if (data.bio !== undefined) updateData.bio = data.bio;
    if (data.currentlyInto !== undefined) updateData.currentlyInto = data.currentlyInto;
    if (data.song !== undefined) updateData.song = data.song;
    if (data.hotTake !== undefined) updateData.hotTake = data.hotTake;
    if (data.top8 !== undefined) updateData.top8 = data.top8 ? JSON.stringify(data.top8) : null;
    if (data.skills !== undefined) updateData.skills = data.skills ? JSON.stringify(data.skills) : null;
    if (data.askMeAbout !== undefined) updateData.askMeAbout = data.askMeAbout ? JSON.stringify(data.askMeAbout) : null;
    if (data.style !== undefined) updateData.style = data.style ? JSON.stringify(data.style) : null;

    const shell = await updateShell(id, updateData);

    if (!shell) {
      return NextResponse.json(
        { error: 'Shell not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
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
      verified: shell.verified,
      twitterHandle: shell.twitterHandle,
      updatedAt: shell.updatedAt,
    });
  } catch (error) {
    console.error('Error updating shell:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
