using TaskManagement.API.DTOs;

namespace TaskManagement.API.Services
{
    public interface ITaskService
    {
        Task<IEnumerable<TaskDto>> GetAllAsync();
        Task<TaskDto> CreateAsync(CreateTaskDto createTaskDto);
        Task UpdateStatusAsync(int id, UpdateTaskStatusDto updateTaskStatusDto);
        Task<IEnumerable<TaskDto>> GetTasksByPriorityAsync(string priority);
    }
}
