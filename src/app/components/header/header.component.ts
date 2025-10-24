import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { DatePipe } from '@angular/common';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, DatePipe],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  currentDate: Date = new Date();

  ngOnInit(){
    setInterval(() => {
      this.currentDate = new Date()
    }, 1000)
  }
}
