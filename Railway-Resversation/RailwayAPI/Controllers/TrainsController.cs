using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RailwayAPI.Data;
using RailwayAPI.DTOs;
using RailwayAPI.Models;

namespace RailwayAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TrainsController : ControllerBase
{
    private readonly RailwayDbContext _context;
    
    public TrainsController(RailwayDbContext context)
    {
        _context = context;
    }
    
    [HttpPost("search")]
    public async Task<ActionResult<IEnumerable<TrainDto>>> SearchTrains([FromBody] TrainSearchDto search)
    {
        var searchDate = search.Date.Date;
        
        var trains = await _context.Trains
            .Where(t => t.SourceStation.ToLower() == search.SourceStation.ToLower() &&
                       t.DestinationStation.ToLower() == search.DestinationStation.ToLower() &&
                       t.Date.Date == searchDate &&
                       t.IsAvailable && t.AvailableSeats > 0)
            .Select(t => new TrainDto
            {
                TrainId = t.TrainId,
                TrainNumber = t.TrainNumber,
                TrainName = t.TrainName,
                SourceStation = t.SourceStation,
                DestinationStation = t.DestinationStation,
                DepartureTime = t.DepartureTime.ToString(@"hh\:mm"),
                ArrivalTime = t.ArrivalTime.ToString(@"hh\:mm"),
                Date = t.Date,
                AvailableSeats = t.AvailableSeats,
                Fare = t.Fare
            })
            .ToListAsync();
            
        return Ok(trains);
    }
    
    [HttpGet]
    public async Task<ActionResult<IEnumerable<TrainDto>>> GetAllTrains()
    {
        var trains = await _context.Trains
            .Where(t => t.IsAvailable)
            .Select(t => new TrainDto
            {
                TrainId = t.TrainId,
                TrainNumber = t.TrainNumber,
                TrainName = t.TrainName,
                SourceStation = t.SourceStation,
                DestinationStation = t.DestinationStation,
                DepartureTime = t.DepartureTime.ToString(@"hh\:mm"),
                ArrivalTime = t.ArrivalTime.ToString(@"hh\:mm"),
                Date = t.Date,
                AvailableSeats = t.AvailableSeats,
                Fare = t.Fare
            })
            .ToListAsync();
            
        return Ok(trains);
    }
    
    [HttpGet("{id}")]
    public async Task<ActionResult<TrainDto>> GetTrain(int id)
    {
        var train = await _context.Trains.FindAsync(id);
        if (train == null)
            return NotFound();
            
        return Ok(new TrainDto
        {
            TrainId = train.TrainId,
            TrainNumber = train.TrainNumber,
            TrainName = train.TrainName,
            SourceStation = train.SourceStation,
            DestinationStation = train.DestinationStation,
            DepartureTime = train.DepartureTime.ToString(@"hh\:mm"),
            ArrivalTime = train.ArrivalTime.ToString(@"hh\:mm"),
            Date = train.Date,
            AvailableSeats = train.AvailableSeats,
            Fare = train.Fare
        });
    }
}