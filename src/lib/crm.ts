import type { ContactFormValues } from "@/validations/contact";

export interface CrmLeadPayload {
  source: "website_contact_form";
  submittedAt: string;
  fullName: string;
  businessEmail: string;
  companyName: string;
  phoneNumber: string;
  serviceRequired: string;
  projectBudget: string;
  projectDescription: string;
}

export interface CrmSyncResult {
  configured: boolean;
  delivered: boolean;
  status?: number;
  error?: string;
}

/**
 * Sends a qualified lead payload to a configured CRM webhook (e.g. HubSpot, Pipedrive, Zapier, or custom endpoint).
 * If CRM_WEBHOOK_URL is not configured, returns { configured: false, delivered: false } cleanly.
 */
export async function syncLeadToCrm(
  values: Omit<ContactFormValues, "website" | "formStartedAt">
): Promise<CrmSyncResult> {
  const webhookUrl = process.env.CRM_WEBHOOK_URL;
  if (!webhookUrl) {
    return { configured: false, delivered: false };
  }

  const payload: CrmLeadPayload = {
    source: "website_contact_form",
    submittedAt: new Date().toISOString(),
    fullName: values.fullName,
    businessEmail: values.businessEmail,
    companyName: values.companyName,
    phoneNumber: values.phoneNumber ?? "",
    serviceRequired: values.serviceRequired,
    projectBudget: values.projectBudget,
    projectDescription: values.projectDescription,
  };

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (process.env.CRM_WEBHOOK_SECRET) {
      headers["X-Webhook-Secret"] = process.env.CRM_WEBHOOK_SECRET;
    }

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!response.ok) {
      return {
        configured: true,
        delivered: false,
        status: response.status,
        error: `CRM webhook responded with HTTP ${response.status}`,
      };
    }

    return {
      configured: true,
      delivered: true,
      status: response.status,
    };
  } catch (err) {
    return {
      configured: true,
      delivered: false,
      error: err instanceof Error ? err.message : "Unknown CRM sync error",
    };
  }
}
