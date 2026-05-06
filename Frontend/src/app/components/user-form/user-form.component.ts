import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';
import { ToastService } from '../../services/toast.service';
import { CreateUser } from '../../models/user.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.css'
})
export class UserFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private toastService = inject(ToastService);

  userForm: FormGroup;
  submitting = false;
  isEditMode = false;
  userId: number | null = null;
  loadingData = false;

  constructor() {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.userId = +id;
        this.loadUser(this.userId);
      }
    });
  }

  loadUser(id: number) {
    this.loadingData = true;
    this.userService.getUsers().subscribe({
      next: (users) => {
        const user = users.find(u => u.id === id);
        if (user) {
          this.userForm.patchValue({
            name: user.name,
            email: user.email
          });
        } else {
          this.toastService.error('User not found');
          this.router.navigate(['/users']);
        }
        this.loadingData = false;
      },
      error: () => {
        this.toastService.error('Failed to load user');
        this.loadingData = false;
        this.router.navigate(['/users']);
      }
    });
  }

  get f() { return this.userForm.controls; }

  onSubmit() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    this.submitting = true;

    const userData: CreateUser = {
      name: this.userForm.value.name,
      email: this.userForm.value.email
    };

    if (this.isEditMode && this.userId) {
      this.userService.updateUser(this.userId, userData).subscribe({
        next: () => {
          this.toastService.success('User updated successfully!');
          this.router.navigate(['/users']);
        },
        error: (err) => {
          this.submitting = false;
          const errorMessage = err.error?.Message || err.error?.message || 'Failed to update user';
          this.toastService.error(errorMessage);
        }
      });
    } else {
      this.userService.createUser(userData).subscribe({
        next: () => {
          this.toastService.success('User created successfully!');
          this.router.navigate(['/users']);
        },
        error: (err) => {
          this.submitting = false;
          const errorMessage = err.error?.Message || err.error?.message || 'Failed to create user';
          this.toastService.error(errorMessage);
        }
      });
    }
  }
}
