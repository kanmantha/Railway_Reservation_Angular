-- Drop existing tables (run only if you want to reset)
-- DROP TABLE IF EXISTS Reservations;
-- DROP TABLE IF EXISTS Passengers;
-- DROP TABLE IF EXISTS Trains;
GO

-- Create Database
IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = 'RailwayDB')
BEGIN
    CREATE DATABASE RailwayDB;
END
GO

USE RailwayDB;
GO

-- Create Trains Table
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Trains')
BEGIN
    CREATE TABLE Trains (
        TrainId INT PRIMARY KEY IDENTITY(1,1),
        TrainNumber NVARCHAR(50) NOT NULL,
        TrainName NVARCHAR(100) NOT NULL,
        SourceStation NVARCHAR(100) NOT NULL,
        DestinationStation NVARCHAR(100) NOT NULL,
        DepartureTime TIME NOT NULL,
        ArrivalTime TIME NOT NULL,
        Date DATETIME NOT NULL,
        TotalSeats INT NOT NULL,
        AvailableSeats INT NOT NULL,
        Fare DECIMAL(10,2) NOT NULL,
        IsAvailable BIT NOT NULL DEFAULT 1
    );
END
GO

-- Create Passengers Table
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Passengers')
BEGIN
    CREATE TABLE Passengers (
        PassengerId INT PRIMARY KEY IDENTITY(1,1),
        Name NVARCHAR(100) NOT NULL,
        Gender NVARCHAR(10) NOT NULL,
        Age INT NOT NULL,
        AadharNumber NVARCHAR(20) NOT NULL
    );
END
GO

-- Create Reservations Table
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Reservations')
BEGIN
    CREATE TABLE Reservations (
        ReservationId INT PRIMARY KEY IDENTITY(1,1),
        PNR NVARCHAR(20) NOT NULL UNIQUE,
        TrainId INT NOT NULL,
        PassengerId INT NOT NULL,
        SeatNumber INT NOT NULL,
        TotalFare DECIMAL(10,2) NOT NULL,
        Status NVARCHAR(20) NOT NULL DEFAULT 'Confirmed',
        BookingDate DATETIME NOT NULL DEFAULT GETDATE(),
        FOREIGN KEY (TrainId) REFERENCES Trains(TrainId),
        FOREIGN KEY (PassengerId) REFERENCES Passengers(PassengerId)
    );
END
GO

-- Insert Sample Train Data
IF NOT EXISTS (SELECT * FROM Trains)
BEGIN
    INSERT INTO Trains (TrainNumber, TrainName, SourceStation, DestinationStation, DepartureTime, ArrivalTime, Date, TotalSeats, AvailableSeats, Fare, IsAvailable)
    VALUES 
    ('EXP001', 'Express One', 'Mumbai', 'Delhi', '10:00', '22:00', DATEADD(DAY, 1, GETDATE()), 100, 100, 1500, 1),
    ('SUP002', 'Super Fast', 'Mumbai', 'Delhi', '14:00', '20:00', DATEADD(DAY, 1, GETDATE()), 80, 80, 2000, 1),
    ('PAT003', 'Patna Express', 'Delhi', 'Patna', '08:00', '16:00', DATEADD(DAY, 1, GETDATE()), 120, 120, 800, 1),
    ('MUM004', 'Mumbai Local', 'Mumbai', 'Pune', '06:00', '08:00', DATEADD(DAY, 1, GETDATE()), 200, 200, 200, 1),
    ('CHN005', 'Chennai Mail', 'Chennai', 'Bangalore', '12:00', '15:00', DATEADD(DAY, 1, GETDATE()), 150, 150, 500, 1);
END
GO

PRINT 'Database setup complete!';

-- Verify data
SELECT * FROM Trains;