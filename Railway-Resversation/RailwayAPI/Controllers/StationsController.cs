using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RailwayAPI.Data;

namespace RailwayAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StationsController : ControllerBase
{
    private readonly RailwayDbContext _context;
    
    public StationsController(RailwayDbContext context)
    {
        _context = context;
    }
    
    [HttpGet]
    public async Task<ActionResult<IEnumerable<string>>> GetStations()
    {
        var stations = await _context.Trains
            .Select(t => t.SourceStation)
            .Union(_context.Trains.Select(t => t.DestinationStation))
            .Distinct()
            .OrderBy(s => s)
            .ToListAsync();
            
        return Ok(stations);
    }
}