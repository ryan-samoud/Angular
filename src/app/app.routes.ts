import { Routes } from '@angular/router';
import { ConferenceList } from './conference-list/conference-list';
import { Notifications } from './notifications/notifications';
import { Profile } from './profile/profile';
import { Friends } from './friends/friends';
import { Error } from './error/error';

export const routes: Routes = [
    {path:"", redirectTo:'conflist',pathMatch:'full'},
    {path:"conflist",component:ConferenceList},
    {path:"notif",component:Notifications},
    {path:"profile",component:Profile},
    {path:"friend",component:Friends},
    {path:"**",component:Error},
];