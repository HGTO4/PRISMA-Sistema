using Microsoft.AspNetCore.Mvc;
using Prisma.Api.Dtos;
using Prisma.Api.Services;

namespace Prisma.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DashboardController : ControllerBase
    {
        private readonly DashboardService _service;

        public DashboardController(DashboardService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<DashboardDto>> Obtener()
        {
            return Ok(await _service.ObtenerAsync());
        }
    }
}
