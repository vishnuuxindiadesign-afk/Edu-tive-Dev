import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface NavItem {
  label: string;
  icon: string;
  active?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  navItems: NavItem[] = [
    { label: 'Items', icon: 'items' },
    { label: 'Baseline Mark Entry', icon: 'baseline', active: true },
    { label: 'Fee Collection', icon: 'fee' },
    { label: 'Institutes', icon: 'institute' },
    { label: 'Students', icon: 'students' },
    { label: 'Profile', icon: 'profile' },
  ];

  setActive(item: NavItem): void {
    this.navItems.forEach(n => n.active = false);
    item.active = true;
  }
}
