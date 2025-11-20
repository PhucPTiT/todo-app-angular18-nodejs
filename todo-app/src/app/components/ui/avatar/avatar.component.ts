import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [],
  templateUrl: './avatar.component.html',
  styleUrl: './avatar.component.scss',
})
export class AvatarComponent {
  @Input() src: string = '';
  @Input() size: number = 50; // Optional size input

  get avatarSrc(): string {
    return this.src || `./assets/image/avatar.webp`;
  }
}
