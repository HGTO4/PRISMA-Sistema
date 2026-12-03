namespace Prisma.Api.Dtos
{
    public record DashboardDto
    (
        int ClientesActivos,
            int ProductosActivos,
            int FacturasActivas,
            int FacturasAnuladas,
            decimal TotalFacturado,
            List<FacturaResumenDto> UltimasFacturas
    );
}
