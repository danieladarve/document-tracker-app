import { http } from "./http";
import type { LoginPayload } from "../types";

export const authClient = {
  csrf: () => http.get("/sanctum/csrf-cookie"),
  login: (data: LoginPayload) => http.post("/login", data),
  logout: () => http.post("/logout"),
};