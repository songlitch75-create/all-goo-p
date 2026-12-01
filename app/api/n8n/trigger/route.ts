import { NextRequest, NextResponse } from 'next/server';
import {
  dispatchN8nWebhook,
  getN8nConfigurationStatus,
  type N8nWorkflowKey,
} from '@/lib/integrations/n8n';
import {
  isVerifiedAdminToken,
  verifyBearerToken,
} from '@/lib/firebase/server-auth';

export async function GET() {
  return NextResponse.json({
    workflows: getN8nConfigurationStatus(),
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      workflow?: N8nWorkflowKey;
      payload?: Record<string, unknown>;
    };

    const workflow = body.workflow;
    if (
      workflow !== 'new_inquiry' &&
      workflow !== 'project_updates' &&
      workflow !== 'task_reminders'
    ) {
      return NextResponse.json(
        { error: 'Unsupported automation workflow key.' },
        { status: 400 }
      );
    }

    if (workflow !== 'new_inquiry') {
      const authHeader = request.headers.get('authorization');
      const decoded = await verifyBearerToken(authHeader);
      if (!isVerifiedAdminToken(decoded)) {
        return NextResponse.json(
          { error: 'Unauthorized: Admin verification required.' },
          { status: 403 }
        );
      }
    }

    const safePayload =
      body.payload && typeof body.payload === 'object' ? body.payload : {};

    const result = await dispatchN8nWebhook(workflow, safePayload);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : 'Failed to trigger automation webhook.',
      },
      { status: 500 }
    );
  }
}
