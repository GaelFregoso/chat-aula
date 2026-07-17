import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import {
  searchOutline,
  chatbubbleEllipsesOutline,
  clipboardOutline,
  rocketOutline,
  megaphoneOutline,
  logOutOutline,
  addOutline,
} from 'ionicons/icons';

import { AuthService } from '../../services/auth.service';

interface RoomItem {
  title: string;
  subtitle: string;
  time: string;
  badge?: string;
  icon: string;
  accent: string;
}

@Component({
  selector: 'app-chats',
  standalone: true,
  templateUrl: './chats.page.html',
  styleUrls: ['./chats.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule],
})
export class ChatsPage {
  search = '';
  categories = ['Todas', 'Académicas', 'Social', 'Urgente'];
  activeCategory = 'Todas';

  user$ = this.authService.user$;

  rooms: RoomItem[] = [
    {
      title: 'General',
      subtitle: '¿Alguien tiene el link?',
      time: '10:30 AM',
      badge: '3',
      icon: 'chatbubble-ellipses-outline',
      accent: '#4065ff',
    },
    {
      title: 'Tareas',
      subtitle: 'Recuerden subir la evidencia',
      time: '09:15 AM',
      icon: 'clipboard-outline',
      accent: '#00c48f',
    },
    {
      title: 'Proyecto final',
      subtitle: 'Firebase ya quedó listo',
      time: 'Ayer',
      icon: 'rocket-outline',
      accent: '#e9a16d',
    },
    {
      title: 'Avisos',
      subtitle: 'Clase cancelada el viernes',
      time: 'Lunes',
      icon: 'megaphone-outline',
      accent: '#d8433b',
    },
  ];

  constructor(private authService: AuthService, private router: Router) {
    addIcons({
      'search-outline': searchOutline,
      'chatbubble-ellipses-outline': chatbubbleEllipsesOutline,
      'clipboard-outline': clipboardOutline,
      'rocket-outline': rocketOutline,
      'megaphone-outline': megaphoneOutline,
      'log-out-outline': logOutOutline,
      'add-outline': addOutline,
    });
  }

  selectCategory(category: string) {
    this.activeCategory = category;
  }

  getInitials(name?: string | null, email?: string | null): string {
    if (name && name.trim().length > 0) {
      const parts = name.trim().split(' ');
      return parts.length > 1
        ? (parts[0][0] + parts[1][0]).toUpperCase()
        : parts[0].slice(0, 2).toUpperCase();
    }
    if (email) {
      return email.slice(0, 2).toUpperCase();
    }
    return '??';
  }

  async logout() {
    await this.authService.logout();
    this.router.navigateByUrl('/login');
  }
}