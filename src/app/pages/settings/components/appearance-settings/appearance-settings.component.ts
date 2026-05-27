import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';

export interface AppearanceSettings {
  theme: 'light' | 'dark' | 'system';
  language: string;
}

@Component({
  selector: 'app-appearance-settings',
  imports: [FormsModule, MatFormFieldModule, MatSelectModule, MatRadioModule, MatButtonModule],
  templateUrl: './appearance-settings.component.html',
  styleUrl: './appearance-settings.component.scss',
})
export class AppearanceSettingsComponent {
  @Input() appearance: AppearanceSettings = {
    theme: 'light',
    language: 'en',
  };

  @Output() appearanceSaved = new EventEmitter<AppearanceSettings>();

  languages = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Español' },
    { value: 'fr', label: 'Français' },
  ];

  onSave(): void {
    this.appearanceSaved.emit(this.appearance);
    console.log('Appearance saved:', this.appearance);
  }
}