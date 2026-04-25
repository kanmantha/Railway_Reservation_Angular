using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RailwayAPI.Data;
using RailwayAPI.DTOs;

namespace RailwayAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BookingsController : ControllerBase
{
    private readonly RailwayDbContext _context;
    
    public BookingsController(RailwayDbContext context)
    {
        _context = context;
    }
    
    [HttpGet]
    public async Task<ActionResult<IEnumerable<ReservationResultDto>>> GetAllBookings()
    {
        var bookings = await _context.Reservations
            .Include(r => r.Train)
            .Include(r => r.Passenger)
            .Select(r => new ReservationResultDto
            {
                PNR = r.PNR,
                TrainNumber = r.Train!.TrainNumber,
                TrainName = r.Train.TrainName,
                SourceStation = r.Train.SourceStation,
                DestinationStation = r.Train.DestinationStation,
                TravelDate = r.Train.Date,
                DepartureTime = r.Train.DepartureTime.ToString(@"hh\:mm"),
                PassengerName = r.Passenger!.Name,
                SeatNumber = r.SeatNumber,
                TotalFare = r.TotalFare,
                Status = r.Status
            })
            .ToListAsync();
            
        return Ok(bookings);
    }
}