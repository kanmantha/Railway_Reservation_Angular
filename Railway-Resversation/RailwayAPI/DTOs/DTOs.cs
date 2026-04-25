namespace RailwayAPI.DTOs;

public class TrainSearchDto
{
    public string SourceStation { get; set; } = string.Empty;
    public string DestinationStation { get; set; } = string.Empty;
    public DateTime Date { get; set; }
}

public class TrainDto
{
    public int TrainId { get; set; }
    public string TrainNumber { get; set; } = string.Empty;
    public string TrainName { get; set; } = string.Empty;
    public string SourceStation { get; set; } = string.Empty;
    public string DestinationStation { get; set; } = string.Empty;
    public string DepartureTime { get; set; } = string.Empty;
    public string ArrivalTime { get; set; } = string.Empty;
    public DateTime Date { get; set; }
    public int AvailableSeats { get; set; }
    public decimal Fare { get; set; }
}

public class PassengerDto
{
    public string Name { get; set; } = string.Empty;
    public string Gender { get; set; } = string.Empty;
    public int Age { get; set; }
    public string AadharNumber { get; set; } = string.Empty;
}

public class ReservationDto
{
    public int TrainId { get; set; }
    public PassengerDto Passenger { get; set; } = new();
}

public class ReservationResultDto
{
    public string PNR { get; set; } = string.Empty;
    public string TrainNumber { get; set; } = string.Empty;
    public string TrainName { get; set; } = string.Empty;
    public string SourceStation { get; set; } = string.Empty;
    public string DestinationStation { get; set; } = string.Empty;
    public DateTime TravelDate { get; set; }
    public string DepartureTime { get; set; } = string.Empty;
    public string PassengerName { get; set; } = string.Empty;
    public int SeatNumber { get; set; }
    public decimal TotalFare { get; set; }
    public string Status { get; set; } = string.Empty;
}