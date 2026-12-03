using Microsoft.EntityFrameworkCore;
using Prisma.Api.Data;
using Prisma.Api.Dtos;

namespace Prisma.Api.Services
{
    public class DashboardService
    {
        private readonly AppDbContext _context;

        public DashboardService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<DashboardDto> ObtenerAsync()
        {
            var clientesActivos = await _context.Clientes.CountAsync(c => c.Activo);
            var productosActivos = await _context.Productos.CountAsync(p => p.Activo);
            var facturasActivas = await _context.Facturas.CountAsync(f => f.Activa);
            var facturasAnuladas = await _context.Facturas.CountAsync(f => !f.Activa);

            var totalFacturado = await _context.Facturas
                .Where(f => f.Activa)
                .SumAsync(f => (decimal?)f.Total) ?? 0m;

            var ultimas = await _context.Facturas
                .AsNoTracking()
                .Include(f => f.Cliente)
                .Where(f => f.Activa)
                .OrderByDescending(f => f.FechaEmision)
                .ThenByDescending(f => f.Id)
                .Take(5)
                .ToListAsync();

            var resumen = ultimas
                .Select(f => new FacturaResumenDto(
                    f.Id, f.Numero, f.Cliente!.Nombre, f.FechaEmision, f.Total, f.MetodoPago, f.Activa))
                .ToList();

            return new DashboardDto(clientesActivos, productosActivos, facturasActivas, facturasAnuladas, totalFacturado, resumen);
        }
    }
}
