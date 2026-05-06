CREATE OR ALTER PROCEDURE sp_GetTasksByPriority
    @Priority NVARCHAR(50)
AS
BEGIN
    SET NOCOUNT ON;

    -- Utilizar JSON_VALUE para filtrar donde la cadena dentro de JSON coincida con la prioridad.
    SELECT 
        Id, Title, Status, CreatedAt, UserId, Metadata
    FROM Tasks
    WHERE ISJSON(Metadata) = 1 
      AND JSON_VALUE(Metadata, '$.Prioridad') = @Priority;
END
GO
