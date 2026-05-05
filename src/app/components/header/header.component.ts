import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  notificationCount = 3;
  messageCount = '9+';
  userName = 'Andrew';
  institutionName = 'RJR Institutions';
  institutionLocation = 'Peelamedu, Coimbatore';
}
