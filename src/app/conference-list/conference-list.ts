import { Component, computed, signal, inject } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../Model/conference';
import { ConferenceDetails } from './conference-details/conference-details';
import { Confservice } from '../Service/confservice';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, DatePipe, UpperCasePipe, NgClass, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  service = inject(Confservice)
  search = signal('');
  today = new Date();
  selected = signal<Conference | null>(null);

  conferences = this.service.conferences;

  filteredConferences = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.conferences().filter(c => c.title.toLowerCase().includes(term));
  });

  select(c: Conference): void {
    this.selected.set(c);
  }

  register(id: number): void {
    this.service.register(id);
  }
}