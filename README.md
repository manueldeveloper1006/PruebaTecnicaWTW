# Fullstack Task Manager

Este es un sistema de gestión de tareas desarrollado como parte de una evaluación técnica. Permite la administración completa (CRUD) de usuarios y tareas, utilizando tecnologías modernas y cumpliendo con requerimientos avanzados de manipulación de datos JSON en la base de datos.

## Tecnologías Utilizadas

* **Frontend:** Angular 17 (Componentes Standalone, Rutas, Reactive Forms).
* **Backend:** .NET 9.0 Web API (C#).
* **Base de Datos:** SQL Server.
* **ORM:** Entity Framework Core.

## Requerimientos Cumplidos

### Base de Datos (SQL Server)
* Se creó el modelo relacional para `Users` y `Tasks`.
* Se definieron **Claves Primarias (PK)** y **Foráneas (FK)** asegurando integridad referencial.
* Se agregó un índice compuesto (`IX_Tasks_UserId_Status`) para optimizar búsquedas frecuentes por estado y usuario.
* El script de creación se encuentra en el archivo `database_schema.sql`.
* Las consultas avanzadas (incluyendo la obtención de tareas por usuario, filtro por estado y ordenamiento por fecha de creación) se encuentran implementadas en el archivo `queries.sql`.
* **Manejo de JSON:** Se incluyó un constraint `ISJSON` en la columna `Metadata` de la tabla `Tasks`. Además, el procedimiento almacenado `sp_GetTasksByPriority` (en `stored_procedures.sql`) filtra eficientemente haciendo uso de la función nativa `JSON_VALUE()`.

### Entregables
* El repositorio contiene todo el código del Frontend y el Backend.
* Los scripts de BD (`database_schema.sql`, `queries.sql`, `stored_procedures.sql`) están en la raíz del proyecto.
* **Manejo de Errores:** Excepciones de llaves foráneas controladas desde el backend (no se pueden borrar usuarios con tareas activas y no se permite pasar de Pending a Done sin pasar por In Progress).

## Pasos para ejecutar el proyecto

### 1. Configurar la Base de Datos
1. Abre SQL Server Management Studio (SSMS).
2. Abre el archivo `database_schema.sql` y ejecútalo para crear la base de datos `TaskTrackerDb`, las tablas y las restricciones.

### 2. Configurar y Ejecutar el Backend (.NET 9.0)
1. Abre la carpeta `Backend` en tu terminal o Visual Studio.
2. Abre el archivo `TaskManagement.sln` y presiona "Play" o ejecuta el comando:
   - dotnet run --launch-profile "https"
   - La API quedará escuchando en `https://localhost:7233`

### 3. Configurar y Ejecutar el Frontend (Angular 17)
1. Abre una nueva terminal en la carpeta `Frontend`.
2. Instala las dependencias de Node.js:
   - npm install
3. Ejecuta el servidor de desarrollo de Angular:
   - npm start
4. Abre tu navegador y navega a `http://localhost:4200`.

## Decisiones Técnicas

* **Arquitectura por Capas (.NET):** El backend se estructuró separando claramente los Controladores (Controllers), la lógica de negocio (Services), el acceso a datos (Repositories) y los DTOs. Esto sigue principios SOLID y permite que el sistema sea testeable y escalable.
* **Componentes Standalone (Angular):** Se utilizó el nuevo estándar de Angular 17 sin módulos (`NgModules`), haciendo el proyecto mucho más ligero y directo a nivel de imports.
* **Almacenamiento de Metadatos en JSON:** Para cumplir con el requerimiento de metadatos libres y etiquetas, en lugar de crear múltiples tablas relacionales para atributos dinámicos, se serializan desde Angular y se guardan como JSON nativo en SQL Server. Se aprovecha la optimización de lectura de JSON de SQL para futuras búsquedas.
* **Notificaciones UX:** Se desarrolló un `ToastService` personalizado en Angular para atrapar y mostrar todos los mensajes de error originados en el backend de manera amigable (como las reglas de no borrar usuarios en uso o no saltar estatus).


