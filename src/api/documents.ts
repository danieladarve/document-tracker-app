import { api } from "./http";
import type { Document, DocumentStatus } from "../types";

export const documentsClient = {
  getDocuments: (status?: DocumentStatus) =>
    api.get<{ data: Document[] }>("/documents", {
      params: status ? { status } : {},
    }),
  getDocument: (id: number) => api.get<{ data: Document }>(`/documents/${id}`),
  createDocument: (data: FormData) =>
    api.post<{ data: Document }>("/documents", data),
  archiveDocument: (id: number) =>
    api.post<{ data: Document }>(`/documents/${id}/archive`),
};