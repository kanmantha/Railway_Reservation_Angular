using Microsoft.EntityFrameworkCore;
using RailwayAPI.Models;

namespace RailwayAPI.Data;

public class RailwayDbContext : DbContext
{
    public RailwayDbContext(DbContextOptions<RailwayDbContext> options) : base(options)
    {
    }
    
    public DbSet<Train> Trains { get; set; }
    public DbSet<Passenger> Passengers { get; set; }
    public DbSet<Reservation> Reservations { get; set; }
    
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        
        var tomorrow = DateTime.Today.AddDays(1).Date;
        
        modelBuilder.Entity<Train>().HasData(
            new Train { TrainId = 1, TrainNumber = "EXP001", TrainName = "Express One", SourceStation = "Mumbai", DestinationStation = "Delhi", DepartureTime = new TimeSpan(10, 0, 0), ArrivalTime = new TimeSpan(22, 0, 0), Date = tomorrow, TotalSeats = 100, AvailableSeats = 100, Fare = 1500, IsAvailable = true },
            new Train { TrainId = 2, TrainNumber = "SUP002", TrainName = "Super Fast", SourceStation = "Mumbai", DestinationStation = "Delhi", DepartureTime = new TimeSpan(14, 0, 0), ArrivalTime = new TimeSpan(20, 0, 0), Date = tomorrow, TotalSeats = 80, AvailableSeats = 80, Fare = 2000, IsAvailable = true },
            new Train { TrainId = 3, TrainNumber = "PAT003", TrainName = "Patna Express", SourceStation = "Delhi", DestinationStation = "Patna", DepartureTime = new TimeSpan(8, 0, 0), ArrivalTime = new TimeSpan(16, 0, 0), Date = tomorrow, TotalSeats = 120, AvailableSeats = 120, Fare = 800, IsAvailable = true },
            new Train { TrainId = 4, TrainNumber = "MUM004", TrainName = "Mumbai Local", SourceStation = "Mumbai", DestinationStation = "Pune", DepartureTime = new TimeSpan(6, 0, 0), ArrivalTime = new TimeSpan(8, 0, 0), Date = tomorrow, TotalSeats = 200, AvailableSeats = 200, Fare = 200, IsAvailable = true },
            new Train { TrainId = 5, TrainNumber = "CHN005", TrainName = "Chennai Mail", SourceStation = "Chennai", DestinationStation = "Bangalore", DepartureTime = new TimeSpan(12, 0, 0), ArrivalTime = new TimeSpan(15, 0, 0), Date = tomorrow, TotalSeats = 150, AvailableSeats = 150, Fare = 500, IsAvailable = true }
        );
    }
}