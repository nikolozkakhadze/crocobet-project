import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { UserService, User } from '../../service/user.service'; 

@Component({
  selector: 'app-users-table',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './users-table.component.html',
  styleUrls: ['./users-table.component.scss']
})
export class UsersTableComponent implements OnInit {
  users: User[] = [];
  searchTerm: string = '';

  constructor(private userService: UserService, private router: Router) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (data) => (this.users = data),
      error: (err) => console.error('Failed to load users:', err)
    });
  }


  get filteredUsers(): User[] {
    const term = this.searchTerm.toLowerCase();
    return this.users.filter(
      (user) =>
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term) ||
        user.phone.toLowerCase().includes(term)
    );
  }

  goToPosts(userId: number): void {
    this.router.navigate(['/posts', userId]);
  }
}
