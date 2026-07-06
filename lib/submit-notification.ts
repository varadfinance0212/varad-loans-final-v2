export type NotificationPayload = {
  formType: "instant-apply" | "contact" | "cibil";
  name: string;
  mobile: string;
  email?: string;
  loanType?: string;
  amount?: string;
  message?: string;
  pan?: string;
};

export async function submitNotification(payload: NotificationPayload) {
  const response = await fetch("/api/notify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.error || "Unable to submit the form.");
  }
  return result as { ok: true; emailSent: boolean; whatsappSent: boolean };
}
