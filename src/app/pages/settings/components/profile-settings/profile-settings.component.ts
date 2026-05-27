import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

export interface ProfileData {
  name: string;
  email: string;
  bio: string;
}

@Component({
  selector: 'app-profile-settings',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './profile-settings.component.html',
  styleUrl: './profile-settings.component.scss',
})
export class ProfileSettingsComponent {
  @Input() profile: ProfileData = {
    name: 'Daniel Apodaca',
    email: 'daniel@example.com',
    bio: '',
  };

  @Output() profileSaved = new EventEmitter<ProfileData>();

  onSave(): void {
    this.profileSaved.emit(this.profile);
    console.log('Profile saved:', this.profile);
  }
}