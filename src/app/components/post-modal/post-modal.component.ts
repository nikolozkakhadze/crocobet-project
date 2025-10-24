import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalService } from '../../service/modal.service';

@Component({
  selector: 'app-post-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './post-modal.component.html',
  styleUrls: ['./post-modal.component.scss']
})
export class PostModalComponent {
  post = computed(() => this.modalService.selectedPost());
  isOpen = computed(() => this.modalService.isModalOpen());

  constructor(public modalService: ModalService) {}

  close() {
    this.modalService.close();
  }
}
