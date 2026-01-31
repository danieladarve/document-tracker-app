export type DocumentStatus = "active" | "expiring_soon" | "expired" | "archived";

export type Document = {
  id: number;
  name: string;
  expires_at: string | null;
  status: DocumentStatus;
  status_label: string;
  archived_at: string | null;
};

export type LoginPayload = {
  email: string;
  password: string;
};