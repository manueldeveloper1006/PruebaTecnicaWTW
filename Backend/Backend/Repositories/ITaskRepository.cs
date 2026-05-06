using TaskManagement.API.Models;

namespace TaskManagement.API.Repositories
{
    public interface ITaskRepository
    {
        Task<IEnumerable<TaskEntity>> GetAllAsync();
        Task<TaskEntity?> GetByIdAsync(int id);
        Task<TaskEntity> AddAsync(TaskEntity task);
        Task UpdateAsync(TaskEntity task);
        Task<IEnumerable<TaskEntity>> GetTasksByPriorityAsync(string priority);
    }
}
