import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostService } from '../../service/post.service';
import { ActivatedRoute } from '@angular/router';
import { ModalService } from '../../service/modal.service'; 
import { PostModalComponent } from '../post-modal/post-modal.component'; 

@Component({
  selector: 'app-posts-table',
  standalone: true,
  imports: [CommonModule, PostModalComponent],
  templateUrl: './posts-table.component.html',
  styleUrls: ['./posts-table.component.scss']
})
export class PostsTableComponent {
  posts: any[] = [];
  userId: number | null = null;
  userName: string = '';

  constructor(
    private postService: PostService,
    private route: ActivatedRoute,
    public modalService: ModalService 
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.userId = Number(params.get('userId'));
      this.userName = params.get('userName') || '';
      this.loadPosts();
    });
  }

  loadPosts(): void {
    if (this.userId) {
      this.postService.getPostByUser(this.userId).subscribe({
        next: (data) => (this.posts = data),
        error: (err) => console.error('Failed to load posts:', err)
      });
    } else {
      this.postService.getPosts().subscribe({
        next: (data) => (this.posts = data),
        error: (err) => console.error('Failed to load posts:', err)
      });
    }
  }

  openModal(post: any) {
    this.modalService.open(post);
  }
}
