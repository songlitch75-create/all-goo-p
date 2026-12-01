import { NextRequest, NextResponse } from 'next/server';
import {
  getAiProviderStatus,
  runAiAssistant,
  type AssistantScope,
} from '@/lib/integrations/ai-provider';
import {
  isVerifiedAdminToken,
  verifyBearerToken,
} from '@/lib/firebase/server-auth';

export async function GET() {
  return NextResponse.json(getAiProviderStatus());
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      scope?: AssistantScope;
      message?: string;
      history?: Array<{ role: 'user' | 'assistant'; content: string }>;
      catalogContext?: string;
      adminWorkspaceContext?: string;
    };

    const scope: AssistantScope = body.scope === 'admin' ? 'admin' : 'public';
    const message = (body.message || '').trim();

    if (!message || message.length > 3000) {
      return NextResponse.json(
        { error: 'Message must be between 1 and 3000 characters.' },
        { status: 400 }
      );
    }

    if (scope === 'admin') {
      const authHeader = request.headers.get('authorization');
      const decoded = await verifyBearerToken(authHeader);
      if (!isVerifiedAdminToken(decoded)) {
        return NextResponse.json(
          { error: 'Unauthorized: Admin verification required for Admin Assistant.' },
          { status: 403 }
        );
      }
    }

    const result = await runAiAssistant({
      scope,
      message,
      history: Array.isArray(body.history) ? body.history.slice(-6) : [],
      catalogContext:
        typeof body.catalogContext === 'string'
          ? body.catalogContext.slice(0, 4000)
          : undefined,
      adminWorkspaceContext:
        scope === 'admin' && typeof body.adminWorkspaceContext === 'string'
          ? body.adminWorkspaceContext.slice(0, 8000)
          : undefined,
    });

    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'AI assistant request failed.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
