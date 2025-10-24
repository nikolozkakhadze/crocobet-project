import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { TodoService, Todo } from '../../service/todo.service';
@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.scss'
})
export class TodoListComponent {
    todos: Todo[] = [];
  userId: number | null = null;

  constructor(private todoService: TodoService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('userId');
      this.userId = idParam ? Number(idParam) : null;

      if (this.userId) {
        this.todoService.getTodosByUser(this.userId).subscribe(data => {
          this.todos = data;
        });
      } else {
        this.todoService.getAllTodos().subscribe(data => {
          this.todos = data;
        });
      }
    });
  
  }

}
