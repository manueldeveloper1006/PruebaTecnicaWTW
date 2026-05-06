namespace TaskManagement.API.DTOs
{
    public class TaskDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        public int UserId { get; set; }
        public string? UserName { get; set; } 
        public string? Metadata { get; set; }
    }

    public class CreateTaskDto
    {
        public string Title { get; set; } = string.Empty;
        public int UserId { get; set; }
        // Se puede enviar información adicional como JSON
        public string? Metadata { get; set; }
    }
    
    public class UpdateTaskStatusDto
    {
        public string Status { get; set; } = string.Empty;
    }
}
