import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-study',
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent],
  template: `
    <ion-header>
      <ion-toolbar><ion-title>Study</ion-title></ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">Próximamente: material de estudio.</ion-content>
  `,
})
export class StudyPage {}