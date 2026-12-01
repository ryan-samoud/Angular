import { Component, inject, signal } from '@angular/core';
import { Confservice } from '../Service/confservice';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  service = inject(Confservice);
  length = this.service.size;
  links=signal([
    {name: 'Profil',path:'profile'},
    {name: 'Conference',path:'conflist'},
    {name: 'Friends',path:'friend'},
    {name: 'Notifications',path:'notif'}
  ]);
}
