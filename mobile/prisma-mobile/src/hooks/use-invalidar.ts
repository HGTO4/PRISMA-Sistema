import { useQueryClient } from "@tanstack/react-query";

// Marca como desactualizado lo guardado en caché bajo esa clave (por ejemplo "clientes":
// la lista y todos los detalles) y también el panel de control, cuyos números
// dependen de todo lo demás
export function useInvalidar(clave: string) {
  const queryClient = useQueryClient();
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: [clave] }),
      queryClient.invalidateQueries({ queryKey: ["dashboard"] }),
    ]);
}
