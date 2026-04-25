using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RailwayAPI.Data;
using RailwayAPI.DTOs;
using RailwayAPI.Models;

namespace RailwayAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ReservationsController : ControllerBase
{
    private readonly RailwayDbContext _context;
    
    public ReservationsController(RailwayDbContext context)
    {
        _context = context;
    }
    
    [HttpPost]
    public async Task<ActionResult<ReservationResultDto>> BookTicket([FromBody] ReservationDto reservationDto)
    {
        var train = await _context.Trains.FindAsync(reservationDto.TrainId);
        if (train == null)
            return BadRequest("Train not found");
            
        if (train.AvailableSeats <= 0)
            return BadRequest("No seats available");
            
        var passenger = new Passenger
        {
            Name = reservationDto.Passenger.Name,
            Gender = reservationDto.Passenger.Gender,
            Age = reservationDto.Passenger.Age,
            AadharNumber = reservationDto.Passenger.AadharNumber
        };
        
        _context.Passengers.Add(passenger);
        await _context.SaveChangesAsync();
        
        var seatNumber = train.TotalSeats - train.AvailableSeats + 1;
        
        var pnr = GeneratePNR();
        
        var reservation = new Reservation
        {
            PNR = pnr,
            TrainId = train.TrainId,
            PassengerId = passenger.PassengerId,
            SeatNumber = seatNumber,
            TotalFare = train.Fare,
            Status = "Confirmed",
            BookingDate = DateTime.Now
        };
        
        _context.Reservations.Add(reservation);
        
        train.AvailableSeats--;
        
        await _context.SaveChangesAsync();
        
        var result = new ReservationResultDto
        {
            PNR = pnr,
            TrainNumber = train.TrainNumber,
            TrainName = train.TrainName,
            SourceStation = train.SourceStation,
            DestinationStation = train.DestinationStation,
            TravelDate = train.Date,
            DepartureTime = train.DepartureTime.ToString(@"hh\:mm"),
            PassengerName = passenger.Name,
            SeatNumber = seatNumber,
            TotalFare = train.Fare,
            Status = "Confirmed"
        };
        
        return Ok(result);
    }
    
    [HttpGet("{pnr}")]
    public async Task<ActionResult<ReservationResultDto>> GetReservationByPNR(string pnr)
    {
        var reservation = await _context.Reservations
            .Include(r => r.Train)
            .Include(r => r.Passenger)
            .FirstOrDefaultAsync(r => r.PNR == pnr);
            
        if (reservation == null)
            return NotFound();
            
        var result = new ReservationResultDto
        {
            PNR = reservation.PNR,
            TrainNumber = reservation.Train!.TrainNumber,
            TrainName = reservation.Train.TrainName,
            SourceStation = reservation.Train.SourceStation,
            DestinationStation = reservation.Train.DestinationStation,
            TravelDate = reservation.Train.Date,
            DepartureTime = reservation.Train.DepartureTime.ToString(@"hh\:mm"),
            PassengerName = reservation.Passenger!.Name,
            SeatNumber = reservation.SeatNumber,
            TotalFare = reservation.TotalFare,
            Status = reservation.Status
        };
        
        return Ok(result);
    }
    
    private string GeneratePNR()
    {
        var random = new Random();
        var pnr = $"PNR{random.Next(10000000, 99999999)}";
        return pnr;
    }
}