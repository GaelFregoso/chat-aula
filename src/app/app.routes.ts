import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
    canActivate: [authGuard],
  },
  // {
  //   path: '',
  //   redirectTo: 'login',
  //   pathMatch: 'full',
  // },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register.page').then((m) => m.RegisterPage),
  },
   {
    path: 'tabs',
    loadComponent: () => import('./pages/tabs/tabs.page').then(m => m.TabsPage),
    children: [
      { path: 'chats', loadComponent: () => import('./pages/chats/chats.page').then(m => m.ChatsPage) },
      { path: 'groups', loadComponent: () => import('./pages/groups/groups.page').then(m => m.GroupsPage) },
      { path: 'study', loadComponent: () => import('./pages/study/study.page').then(m => m.StudyPage) },
      { path: 'profile', loadComponent: () => import('./pages/profile/profile.page').then(m => m.ProfilePage) },
      { path: '', redirectTo: 'chats', pathMatch: 'full' },
    ],
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' }


  // {
  //   path: 'chats',
  //   loadComponent: () => import('./pages/chats/chats.page').then( m => m.ChatsPage)
  // },
  // {
  //   path: 'tabs',
  //   loadComponent: () => import('./pages/tabs/tabs.page').then( m => m.TabsPage)
  // },
  // {
  //   path: 'groups',
  //   loadComponent: () => import('./pages/groups/groups.page').then( m => m.GroupsPage)
  // },
  // {
  //   path: 'study',
  //   loadComponent: () => import('./pages/study/study.page').then( m => m.StudyPage)
  // },
  // {
  //   path: 'profile',
  //   loadComponent: () => import('./pages/profile/profile.page').then( m => m.ProfilePage)
  // },
];
