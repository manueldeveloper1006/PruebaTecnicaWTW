import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task.service';
import { ToastService } from '../../services/toast.service';
import { Task } from '../../models/task.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent implements OnInit {
  private taskService = inject(TaskService);
  private toastService = inject(ToastService);

  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  currentFilter: string = 'All';
  loading: boolean = true;

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.loading = true;
    this.taskService.getTasks().subscribe({
      next: (data) => {
        this.tasks = data;
        this.applyFilter(this.currentFilter);
        this.loading = false;
      },
      error: (err) => {
        this.toastService.error('Error loading tasks');
        this.loading = false;
        console.error(err);
      }
    });
  }

  applyFilter(status: string) {
    this.currentFilter = status;
    if (status === 'All') {
      this.filteredTasks = [...this.tasks];
    } else {
      this.filteredTasks = this.tasks.filter(t => t.status === status);
    }
  }

  changeStatus(task: Task, newStatus: string) {
    if (task.status === newStatus) return;

    this.taskService.updateTaskStatus(task.id, newStatus).subscribe({
      next: () => {
        this.toastService.success(`Task status updated to ${newStatus}`);
        task.status = newStatus;
        this.applyFilter(this.currentFilter); 
      },
      error: (err) => {
        // Gestionamos la regla de negocio: No se puede cambiar directamente de Pendiente a Hecho.
        if (err.status === 400 && err.error) {
          const errorMessage = err.error.Message || err.error.message || (typeof err.error === 'string' ? err.error : 'Status not allowed.');
          this.toastService.error(errorMessage);
        } else {
          this.toastService.error('Failed to update task status');
        }
      }
    });
  }

  getStatusClass(status: string): string {
    switch(status.toLowerCase()) {
      case 'pending': return 'badge-pending';
      case 'in progress': return 'badge-inprogress';
      case 'done': return 'badge-done';
      default: return '';
    }
  }

  getEstimatedDate(metadata?: string): string | null {
    if (!metadata) return null;
    try {
      const parsed = JSON.parse(metadata);
      return parsed.FechaEstimada || null;
    } catch {
      return null;
    }
  }

  getPriority(metadata?: string): string | null {
    if (!metadata) return null;
    try {
      const parsed = JSON.parse(metadata);
      return parsed.Prioridad || null;
    } catch {
      return null;
    }
  }

  getPriorityClass(priority: string | null): string {
    if (!priority) return '';
    switch(priority.toLowerCase()) {
      case 'high': return 'badge-priority-high';
      case 'medium': return 'badge-priority-medium';
      case 'normal': return 'badge-priority-normal';
      case 'low': return 'badge-priority-low';
      default: return '';
    }
  }
}
