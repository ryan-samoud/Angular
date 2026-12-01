import { Component, inject, signal } from '@angular/core';
import { Userservice } from '../Service/userservice';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  service = inject(Userservice);
  user = this.service.user;
  Userinfo = signal('Profil utilisateur');

  sendmsg() {
    alert('hello');
  }
}