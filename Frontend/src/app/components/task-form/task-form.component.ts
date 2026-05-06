import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { UserService } from '../../services/user.service';
import { ToastService } from '../../services/toast.service';
import { User } from '../../models/user.model';
import { CreateTask } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})
export class TaskFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private taskService = inject(TaskService);
  private userService = inject(UserService);
  private router = inject(Router);
  private toastService = inject(ToastService);

  taskForm: FormGroup;
  users: User[] = [];
  submitting = false;
  loadingUsers = true;

  constructor() {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      userId: ['', [Validators.required]],
      priority: ['Normal'],
      dueDate: ['', [Validators.required]],
      tags: [''],
      metadata: ['']
    });
  }

  ngOnInit() {
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.loadingUsers = false;
      },
      error: (err) => {
        this.toastService.error('Failed to load users');
        this.loadingUsers = false;
      }
    });
  }

  get f() { return this.taskForm.controls; }

  onSubmit() {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    this.submitting = true;

    // Los metadatos son opcionales, pero si se proporcionan, deben ser cadenas JSON válidas.
    // Encapsulamos la entrada del usuario en una estructura JSON limpia para evitar problemas de formato y validación en el backend.
    const metadataObj: any = {
      Prioridad: this.taskForm.value.priority,
      taskName: this.taskForm.value.title,
      FechaEstimada: this.taskForm.value.dueDate
    };

    if (this.taskForm.value.tags) {
      metadataObj.Etiquetas = this.taskForm.value.tags
        .split(',')
        .map((t: string) => t.trim())
        .filter((t: string) => t.length > 0);
    }

    if (this.taskForm.value.metadata) {
      metadataObj.notes = this.taskForm.value.metadata;
    }
    const metadataStr = JSON.stringify(metadataObj);

    const newTask: CreateTask = {
      title: this.taskForm.value.title,
      userId: Number(this.taskForm.value.userId),
      metadata: metadataStr
    };

    this.taskService.createTask(newTask).subscribe({
      next: () => {
        this.toastService.success('Task created successfully!');
        this.router.navigate(['/tasks']);
      },
      error: (err) => {
        this.submitting = false;
        const errorMessage = err.error?.Message || err.error?.message || (typeof err.error === 'string' ? err.error : 'Failed to create task');
        this.toastService.error(errorMessage);
      }
    });
  }
}
