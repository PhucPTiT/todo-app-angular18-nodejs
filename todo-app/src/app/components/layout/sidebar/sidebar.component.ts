import { Component } from '@angular/core';
import { AvatarComponent } from '../../ui/avatar/avatar.component';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [AvatarComponent, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  routes = [
    { name: 'Home', icon: 'fas fa-home', url: '/home' },
    { name: 'Profile', icon: 'fas fa-user', url: '/profile' },
    { name: 'Settings', icon: 'fas fa-cog', url: '/settings' },
    // Thêm routes khác nếu cần
  ];
}
