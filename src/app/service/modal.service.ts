import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ModalService {
  
  isModalOpen = signal(false);
  selectedPost = signal<any | null>(null);

  open(post: any) {
    this.selectedPost.set(post);
    this.isModalOpen.set(true);
  }

  close() {
    this.isModalOpen.set(false);
    this.selectedPost.set(null);
  }
}
