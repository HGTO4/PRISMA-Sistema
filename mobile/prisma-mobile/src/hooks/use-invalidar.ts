import { useQueryClient } from "@tanstack/react-query";

// Marca como desactualizado todo lo guardado en caché que empiece con esa clave
export function useInvalidar(clave: string) {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: [clave] });
}
