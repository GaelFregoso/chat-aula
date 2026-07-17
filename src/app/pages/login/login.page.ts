import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonLabel, IonInput, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import {
  mailOutline,
  lockClosedOutline,
  eyeOutline,
  eyeOffOutline,
  chatboxEllipses,
  arrowForwardOutline,
  personAddOutline,
  schoolOutline,
  shieldCheckmarkOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonContent, IonLabel, IonInput, IonButton, IonIcon, CommonModule, FormsModule],
})
export class LoginPage implements OnInit {
  email = '';
  password = '';

  mailIcon = 'mail-outline';
  lockIcon = 'lock-closed-outline';
  eyeIcon = 'eye-outline';
  eyeOffIcon = 'eye-off-outline';
  showPassword = false;

  constructor(private authService: AuthService, private router: Router) {
    addIcons({
      'mail-outline': mailOutline,
      'lock-closed-outline': lockClosedOutline,
      'eye-outline': eyeOutline,
      'eye-off-outline': eyeOffOutline,
      'chatbox-ellipses': chatboxEllipses,
      'arrow-forward-outline': arrowForwardOutline,
      'person-add-outline': personAddOutline,
      'school-outline': schoolOutline,
      'shield-checkmark-outline': shieldCheckmarkOutline,
    });
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }


  ngOnInit() {}

async login() {
  try {
    await this.authService.login(this.email, this.password);
    this.router.navigateByUrl('/tabs/chats');
  } catch (error: any) {
    console.error('Error de login:', error.code, error.message);
    // aquí puedes mostrar un ion-toast con el mensaje de error
  }
}

  forgotPassword(event: Event) {
    event.preventDefault();
    console.log('forgot password');
  }

  goToRegister() {
    console.log('go to register');
  }
}