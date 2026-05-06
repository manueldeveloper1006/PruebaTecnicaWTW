
-- 1. Obtener tareas por usuario, filtrado por estado y ordenado por fecha de creación
SELECT 
    t.Id, 
    t.Title, 
    t.Status, 
    t.CreatedAt, 
    u.Name AS UserName
FROM Tasks t
JOIN Users u ON t.UserId = u.Id
WHERE t.UserId = 1 
  AND t.Status = 'Pending'
ORDER BY t.CreatedAt DESC;

-- =========================================
-- REQUERIMIENTO ADICIONAL: MANEJO DE JSON
-- =========================================

-- 2. ISJSON: Ya siendo utilizado en el CHECK constraint de la tabla creada.

-- 3. Mostrar uso de JSON_VALUE:
-- Consultar o Filtrar un campo del JSON (Ej: Prioridad = medium)
SELECT 
    Id, Title, Status, Metadata
FROM Tasks
WHERE JSON_VALUE(Metadata, '$.Prioridad') = 'medium';

-- 4. Mostrar uso de JSON_QUERY:
-- Extraer un objeto/array completo del JSON (Ej: Extraer el array de "Etiquetas")
SELECT 
    Id, Title, JSON_VALUE(Metadata, '$.Prioridad') AS PrioridadValor
FROM Tasks
WHERE ISJSON(Metadata) = 1 AND JSON_VALUE(Metadata, '$.Prioridad') IS NOT NULL;

-- 5. Mostrar uso de OPENJSON:
-- Expandir propiedades JSON en formato de tabla (convierte JSON a filas)
SELECT 
    t.Id, 
    t.Title,
    metadata_parsed.[key] AS MetaKey,
    metadata_parsed.[value] AS MetaValue
FROM Tasks t
CROSS APPLY OPENJSON(t.Metadata) AS metadata_parsed
WHERE t.Metadata IS NOT NULL;
