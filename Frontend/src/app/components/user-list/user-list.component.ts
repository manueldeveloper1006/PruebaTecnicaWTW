import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';
import { ToastService } from '../../services/toast.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent implements OnInit {
  private userService = inject(UserService);
  private toastService = inject(ToastService);

  users: User[] = [];
  loading = true;

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.loading = true;
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
      },
      error: (err) => {
        this.toastService.error('Failed to load users');
        this.loading = false;
      }
    });
  }

  deleteUser(id: number, name: string) {
    if (confirm(`Are you sure you want to delete user ${name}?`)) {
      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.toastService.success(`User ${name} deleted successfully`);
          this.loadUsers(); 
        },
        error: (err) => {
          const errorMessage = err.error?.Message || err.error?.message || 'Failed to delete user';
          this.toastService.error(errorMessage);
        }
      });
    }
  }
}
