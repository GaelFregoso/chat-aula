import { Component } from '@angular/core';
import {
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonLabel,
  IonIcon,
  IonRouterOutlet,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  chatboxEllipses,
  peopleOutline,
  bookOutline,
  personOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-tabs',
  standalone: true,
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  imports: [IonTabs, IonTabBar, IonTabButton, IonLabel, IonIcon, IonRouterOutlet],
})
export class TabsPage {
  constructor() {
    addIcons({
      'chatbox-ellipses': chatboxEllipses,
      'people-outline': peopleOutline,
      'book-outline': bookOutline,
      'person-outline': personOutline,
    });
  }
}