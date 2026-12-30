import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

interface Device {
  id: number;
  name: string;
  location: string | null;
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private http = inject(HttpClient);
  devices = signal<Device[]>([]);
  errors = signal<string[]>([]);
  form = new FormGroup({
    name: new FormControl('', { nonNullable: true }),
    location: new FormControl('', { nonNullable: true }),
  });

  constructor() {
    this.http.get<Device[]>('http://localhost:3000/devices').subscribe((data) => {
      this.devices.set(data);
    });
  }

  save() {
    this.errors.set([]); // clear old messages first
    this.http.post<Device>('http://localhost:3000/devices', this.form.getRawValue()).subscribe({
      next: (created) => {
        this.devices.update((list) => [...list, created]);
        this.form.reset();
      },
      error: (err) => {
        const message = err.error.message;
        this.errors.set(Array.isArray(message) ? message : [message]);
      },
    });
  }
}
