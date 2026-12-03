import { api } from "@/services/api-client";
import type { Dashboard } from "@/types/dashboard";

export const dashboardService = {
  obtener: () => api.get<Dashboard>("/api/dashboard"),
};
