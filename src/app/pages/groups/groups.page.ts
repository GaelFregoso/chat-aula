import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';

@Component({
  selector: 'app-groups',
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent],
  template: `
    <ion-header>
      <ion-toolbar><ion-title>Groups</ion-title></ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">Próximamente: grupos de estudio.</ion-content>
  `,
})
export class GroupsPage {}