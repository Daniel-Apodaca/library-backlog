import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { ProfileSettingsComponent, ProfileData } from './components/profile-settings/profile-settings.component';
import { NotificationSettingsComponent, NotificationSettings } from './components/notification-settings/notification-settings.component';
import { AppearanceSettingsComponent, AppearanceSettings } from './components/appearance-settings/appearance-settings.component';

@Component({
  selector: 'app-settings',
  imports: [MatTabsModule, ProfileSettingsComponent, NotificationSettingsComponent, AppearanceSettingsComponent],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
})
export class SettingsComponent {
  profile: ProfileData = {
    name: 'Daniel Apodaca',
    email: 'daniel@example.com',
    bio: 'Book lover and developer',
  };

  notifications: NotificationSettings = {
    emailNotifications: true,
    newReleases: true,
    recommendations: false,
    activityLog: false,
  };

  appearance: AppearanceSettings = {
    theme: 'light',
    language: 'es',
  };

  onProfileSaved(data: ProfileData): void {
    this.profile = data;
    console.log('Settings recibió perfil:', data);
  }

  onNotificationsSaved(data: NotificationSettings): void {
    this.notifications = data;
    console.log('Settings recibió notificaciones:', data);
  }

  onAppearanceSaved(data: AppearanceSettings): void {
    this.appearance = data;
    console.log('Settings recibió apariencia:', data);
  }
}