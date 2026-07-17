import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonLabel, IonInput, IonButton, IonIcon } from '@ionic/angular/standalone';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import {
  mailOutline,
  lockClosedOutline,
  shieldCheckmarkOutline,
  eyeOutline,
  eyeOffOutline,
  arrowForwardOutline,
  school,
  logoGoogle,
  logoWindows,
} from 'ionicons/icons';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [IonContent, IonLabel, IonInput, IonButton, IonIcon, CommonModule, FormsModule],
})
export class RegisterPage implements OnInit {
  email = '';
  password = '';
  confirmPassword = '';

  mailIcon = 'mail-outline';
  lockIcon = 'lock-closed-outline';
  confirmIcon = 'shield-checkmark-outline';
  eyeIcon = 'eye-outline';
  eyeOffIcon = 'eye-off-outline';

  showPassword = false;
  showConfirmPassword = false;
  passwordMismatch = false;

  constructor(private authService: AuthService, private router: Router) {
    addIcons({
      'mail-outline': mailOutline,
      'lock-closed-outline': lockClosedOutline,
      'shield-checkmark-outline': shieldCheckmarkOutline,
      'eye-outline': eyeOutline,
      'eye-off-outline': eyeOffOutline,
      'arrow-forward-outline': arrowForwardOutline,
      school,
      'logo-google': logoGoogle,
      'logo-windows': logoWindows,
    });
  }

  
  ngOnInit() {}

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }


  
  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  checkPasswordMatch() {
    this.passwordMismatch =
      this.confirmPassword.length > 0 && this.password !== this.confirmPassword;
  }

  canSubmit(): boolean {
    return (
      this.email.trim().length > 0 &&
      this.password.length >= 6 &&
      this.password === this.confirmPassword
    );
  }

async register() {
  this.checkPasswordMatch();
  if (!this.canSubmit()) return;

  try {
    await this.authService.register(this.email, this.password);
    this.router.navigateByUrl('/home');
  } catch (error: any) {
    console.error('Error de registro:', error.code, error.message);
  }
}

  registerWithGoogle() {
    console.log('register with Google');
  }

  registerWithMicrosoft() {
    console.log('register with Microsoft');
  }

  goToLogin() {
    this.router.navigateByUrl('/login');
  }
}