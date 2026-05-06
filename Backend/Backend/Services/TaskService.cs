using TaskManagement.API.DTOs;
using TaskManagement.API.Models;
using TaskManagement.API.Repositories;

namespace TaskManagement.API.Services
{
    public class TaskService : ITaskService
    {
        private readonly ITaskRepository _taskRepository;
        private readonly IUserRepository _userRepository;

        public TaskService(ITaskRepository taskRepository, IUserRepository userRepository)
        {
            _taskRepository = taskRepository;
            _userRepository = userRepository;
        }

        public async Task<IEnumerable<TaskDto>> GetAllAsync()
        {
            var tasks = await _taskRepository.GetAllAsync();
            return tasks.Select(t => new TaskDto
            {
                Id = t.Id,
                Title = t.Title,
                Status = t.Status,
                CreatedAt = t.CreatedAt,
                UserId = t.UserId,
                UserName = t.User?.Name,
                Metadata = t.Metadata
            });
        }

        public async Task<TaskDto> CreateAsync(CreateTaskDto createTaskDto)
        {
            if (string.IsNullOrWhiteSpace(createTaskDto.Title))
                throw new ArgumentException("Task title is required.");

            var user = await _userRepository.GetByIdAsync(createTaskDto.UserId);
            if (user == null)
                throw new ArgumentException("Task must have a valid assigned user.");

            var task = new TaskEntity
            {
                Title = createTaskDto.Title,
                UserId = createTaskDto.UserId,
                Metadata = createTaskDto.Metadata,
                Status = "Pending",
                CreatedAt = DateTime.Now
            };

            var createdTask = await _taskRepository.AddAsync(task);

            return new TaskDto
            {
                Id = createdTask.Id,
                Title = createdTask.Title,
                Status = createdTask.Status,
                CreatedAt = createdTask.CreatedAt,
                UserId = createdTask.UserId,
                UserName = user.Name,
                Metadata = createdTask.Metadata
            };
        }

        public async Task UpdateStatusAsync(int id, UpdateTaskStatusDto updateTaskStatusDto)
        {
            var task = await _taskRepository.GetByIdAsync(id);
            if (task == null)
                throw new KeyNotFoundException($"Task with Id {id} not found.");

            var newStatus = updateTaskStatusDto.Status;
            
            // Regla de Negocio: No se permite saltar de Pending a Done directamente.
            if (task.Status == "Pending" && newStatus == "Done")
                throw new InvalidOperationException("Tasks cannot be moved directly from Pending to Done. They must be moved to In Progress first.");

            var validStatuses = new[] { "Pending", "InProgress", "In Progress", "Done" };
            if (!validStatuses.Contains(newStatus))
                throw new ArgumentException("Status not allowed.");

            task.Status = newStatus;
            await _taskRepository.UpdateAsync(task);
        }

        public async Task<IEnumerable<TaskDto>> GetTasksByPriorityAsync(string priority)
        {
            var tasks = await _taskRepository.GetTasksByPriorityAsync(priority);
            return tasks.Select(t => new TaskDto
            {
                Id = t.Id,
                Title = t.Title,
                Status = t.Status,
                CreatedAt = t.CreatedAt,
                UserId = t.UserId,
                UserName = t.User?.Name,
                Metadata = t.Metadata
            });
        }
    }
}
