import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastController, LoadingController } from '@ionic/angular';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false
})
export class RegisterPage {
  registerForm: FormGroup;
  showPassword = false;
  showConfirm = false;

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private auth = inject(AuthService);
  private toastCtrl = inject(ToastController);
  private loadingCtrl = inject(LoadingController);

  constructor() {
    this.registerForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmar: ['', [Validators.required]]
    }, { validators: this.passwordsMatch });
  }

  passwordsMatch(group: AbstractControl) {
    const pass = group.get('password')?.value;
    const confirm = group.get('confirmar')?.value;
    return pass === confirm ? null : { mismatch: true };
  }

  async onRegister() {
    if (this.registerForm.invalid) {
      const toast = await this.toastCtrl.create({
        message: 'Por favor completa todos los campos correctamente.',
        duration: 2500,
        color: 'warning',
        position: 'bottom'
      });
      toast.present();
      return;
    }

    if (this.registerForm.hasError('mismatch')) {
      const toast = await this.toastCtrl.create({
        message: 'Las contraseñas no coinciden.',
        duration: 2500,
        color: 'danger',
        position: 'bottom'
      });
      toast.present();
      return;
    }

    const loading = await this.loadingCtrl.create({ message: 'Creando cuenta...' });
    await loading.present();

    const { nombre, email, password } = this.registerForm.value;

    try {
      const newUser = await this.auth.register({ nombre, email, password });
      await loading.dismiss();
      const toast = await this.toastCtrl.create({
        message: `¡Bienvenido, ${newUser.nombre}! Tu cuenta fue creada.`,
        duration: 2500,
        color: 'success',
        position: 'bottom'
      });
      toast.present();

      if (newUser.role === 'admin') {
        this.router.navigateByUrl('/admin', { replaceUrl: true });
      } else {
        this.router.navigateByUrl('/tabs/tab1', { replaceUrl: true });
      }
    } catch (error: any) {
      await loading.dismiss();
      const toast = await this.toastCtrl.create({
        message: error.message || 'Ya existe una cuenta con ese correo.',
        duration: 2500,
        color: 'warning',
        position: 'bottom'
      });
      toast.present();
    }
  }

  goToLogin() {
    this.router.navigateByUrl('/login');
  }
}
