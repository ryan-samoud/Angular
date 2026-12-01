import { Injectable, signal } from '@angular/core';
import { User } from '../Model/user';

@Injectable({
  providedIn: 'root',
})
export class Userservice {
  user = signal<User>({
    name: 'Ryan',
    email: 'Ryan.Samoud@esprit.tn',
  });
}