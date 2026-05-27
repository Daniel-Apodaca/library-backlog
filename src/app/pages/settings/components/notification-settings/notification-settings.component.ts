import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';

export interface NotificationSettings {
  emailNotifications: boolean;
  newReleases: boolean;
  recommendations: boolean;
  activityLog: boolean;
}

@Component({
  selector: 'app-notification-settings',
  imports: [FormsModule, MatSlideToggleModule, MatButtonModule],
  templateUrl: './notification-settings.component.html',
  styleUrl: './notification-settings.component.scss',
})
export class NotificationSettingsComponent {
  @Input() notifications: NotificationSettings = {
    emailNotifications: true,
    newReleases: true,
    recommendations: false,
    activityLog: false,
  };

  @Output() notificationsSaved = new EventEmitter<NotificationSettings>();

  onSave(): void {
    this.notificationsSaved.emit(this.notifications);
    console.log('Notifications saved:', this.notifications);
  }
}