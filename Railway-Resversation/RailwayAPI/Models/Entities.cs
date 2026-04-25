using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace RailwayAPI.Models;

public class Train
{
    [Key]
    public int TrainId { get; set; }
    
    [Required]
    [MaxLength(50)]
    public string TrainNumber { get; set; } = string.Empty;
    
    [Required]
    [MaxLength(100)]
    public string TrainName { get; set; } = string.Empty;
    
    [Required]
    [MaxLength(100)]
    public string SourceStation { get; set; } = string.Empty;
    
    [Required]
    [MaxLength(100)]
    public string DestinationStation { get; set; } = string.Empty;
    
    public TimeSpan DepartureTime { get; set; }
    public TimeSpan ArrivalTime { get; set; }
    public DateTime Date { get; set; }
    public int TotalSeats { get; set; }
    public int AvailableSeats { get; set; }
    public decimal Fare { get; set; }
    public bool IsAvailable { get; set; } = true;
    
    public virtual ICollection<Reservation> Reservations { get; set; } = new List<Reservation>();
}

public class Passenger
{
    [Key]
    public int PassengerId { get; set; }
    
    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;
    
    [Required]
    [MaxLength(10)]
    public string Gender { get; set; } = string.Empty;
    
    public int Age { get; set; }
    
    [Required]
    [MaxLength(20)]
    public string AadharNumber { get; set; } = string.Empty;
    
    public virtual ICollection<Reservation> Reservations { get; set; } = new List<Reservation>();
}

public class Reservation
{
    [Key]
    public int ReservationId { get; set; }
    
    [Required]
    [MaxLength(20)]
    public string PNR { get; set; } = string.Empty;
    
    public int TrainId { get; set; }
    [ForeignKey("TrainId")]
    public virtual Train? Train { get; set; }
    
    public int PassengerId { get; set; }
    [ForeignKey("PassengerId")]
    public virtual Passenger? Passenger { get; set; }
    
    public int SeatNumber { get; set; }
    public decimal TotalFare { get; set; }
    public string Status { get; set; } = "Confirmed";
    public DateTime BookingDate { get; set; } = DateTime.Now;
}