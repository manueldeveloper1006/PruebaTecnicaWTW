-- =========================================
-- CREATE DATABASE
-- =========================================
IF DB_ID('TaskTrackerDb') IS NULL
BEGIN
    CREATE DATABASE TaskTrackerDb;
END
GO

USE TaskTrackerDb;
GO

-- =========================================
-- CREATE TABLES
-- =========================================
IF OBJECT_ID('dbo.Users', 'U') IS NULL
BEGIN
    CREATE TABLE Users (
        Id INT IDENTITY(1,1) PRIMARY KEY,
        Name NVARCHAR(100) NOT NULL,
        Email NVARCHAR(100) NOT NULL UNIQUE
    );
END
GO

IF OBJECT_ID('dbo.Tasks', 'U') IS NULL
BEGIN
    CREATE TABLE Tasks (
        Id INT IDENTITY(1,1) PRIMARY KEY,
        Title NVARCHAR(200) NOT NULL,
        Status NVARCHAR(50) NOT NULL DEFAULT 'Pending',
        CreatedAt DATETIME NOT NULL DEFAULT GETDATE(),
        UserId INT NOT NULL,
        Metadata NVARCHAR(MAX) NULL,
        CONSTRAINT FK_Tasks_Users FOREIGN KEY (UserId) REFERENCES Users(Id)
    );
END
GO

-- =========================================
-- INDEXES
-- =========================================
-- Crear index para optimizar consultas por estado y usuario
IF NOT EXISTS(SELECT * FROM sys.indexes WHERE name = 'IX_Tasks_UserId_Status' AND object_id = OBJECT_ID('Tasks'))
BEGIN
    CREATE NONCLUSTERED INDEX IX_Tasks_UserId_Status ON Tasks(UserId, Status);
END
GO

-- =========================================
-- JSON VALIDATION TRIGGER OR CONSTRAINT
-- =========================================
-- Validar que si hay metadata, sea un JSON válido
IF NOT EXISTS(SELECT * FROM sys.check_constraints WHERE name = 'CHK_Tasks_Metadata_IsJson' AND parent_object_id = OBJECT_ID('Tasks'))
BEGIN
    ALTER TABLE Tasks ADD CONSTRAINT CHK_Tasks_Metadata_IsJson CHECK (Metadata IS NULL OR ISJSON(Metadata) = 1);
END
GO

