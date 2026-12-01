import crypto from 'node:crypto';

export type N8nWorkflowKey = 'new_inquiry' | 'project_updates' | 'task_reminders';

const ENV_MAP: Record<N8nWorkflowKey, string> = {
  new_inquiry: 'N8N_INQUIRY_WEBHOOK_URL',
  project_updates: 'N8N_PROJECT_WEBHOOK_URL',
  task_reminders: 'N8N_TASK_WEBHOOK_URL',
};

function isAllowedExternalUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function getN8nConfigurationStatus(): Record<
  N8nWorkflowKey,
  { configured: boolean; envVar: string }
> {
  return {
    new_inquiry: {
      configured: Boolean(process.env.N8N_INQUIRY_WEBHOOK_URL?.trim()),
      envVar: ENV_MAP.new_inquiry,
    },
    project_updates: {
      configured: Boolean(process.env.N8N_PROJECT_WEBHOOK_URL?.trim()),
      envVar: ENV_MAP.project_updates,
    },
    task_reminders: {
      configured: Boolean(process.env.N8N_TASK_WEBHOOK_URL?.trim()),
      envVar: ENV_MAP.task_reminders,
    },
  };
}

export interface N8nDispatchResult {
  dispatched: boolean;
  configured: boolean;
  statusText: string;
  httpStatus?: number;
}

export async function dispatchN8nWebhook(
  workflow: N8nWorkflowKey,
  payload: Record<string, unknown>
): Promise<N8nDispatchResult> {
  const envName = ENV_MAP[workflow];
  const rawUrl = process.env[envName]?.trim();

  if (!rawUrl) {
    return {
      dispatched: false,
      configured: false,
      statusText: `Webhook not configured (${envName} is unset). Event saved locally only.`,
    };
  }

  const parsedUrl = isAllowedExternalUrl(rawUrl);
  if (!parsedUrl) {
    return {
      dispatched: false,
      configured: true,
      statusText: `Configured ${envName} rejected by outbound URL safety check.`,
    };
  }

  const body = JSON.stringify({
    workflow,
    timestamp: new Date().toISOString(),
    payload,
  });

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'User-Agent': 'AquaStudio-2.0-Webhook',
  };

  const secret = process.env.N8N_WEBHOOK_SECRET?.trim();
  if (secret) {
    const signature = crypto
      .createHmac('sha256', secret)
      .update(body)
      .digest('hex');
    headers['X-Aqua-Signature'] = signature;
  }

  try {
    const res = await fetch(parsedUrl.toString(), {
      method: 'POST',
      headers,
      body,
      signal: AbortSignal.timeout(8000),
    });

    return {
      dispatched: res.ok,
      configured: true,
      httpStatus: res.status,
      statusText: res.ok
        ? `Webhook delivered (HTTP ${res.status}).`
        : `Webhook endpoint responded with HTTP ${res.status}.`,
    };
  } catch (error) {
    return {
      dispatched: false,
      configured: true,
      statusText:
        error instanceof Error
          ? `Webhook delivery failed: ${error.message}`
          : 'Webhook delivery failed.',
    };
  }
}
