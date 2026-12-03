import { dashboardService } from "@/services/dashboard-service";
import { useQuery } from "@tanstack/react-query";

export function useDashboard() {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: () => dashboardService.obtener(),
  });
}
