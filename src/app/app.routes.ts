import { Routes } from '@angular/router';
import { UsersTableComponent } from './components/users-table/users-table.component';
import { PostsTableComponent } from './components/posts-table/posts-table.component';
import { TodoListComponent } from './components/todo-list/todo-list.component';

export const routes: Routes = [
    {path: '', redirectTo: 'users', pathMatch: 'full'},
    {path: 'users', component: UsersTableComponent},
    {path: 'posts', component: PostsTableComponent },  
    {path: 'posts/:userId', component: PostsTableComponent},
    {path: 'todos', component: TodoListComponent},
    { path: 'todos/:userId',component: TodoListComponent}
    

];
