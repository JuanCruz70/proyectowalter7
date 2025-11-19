import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css'],
})
export class RegistroComponent {
  registroForm: FormGroup;
  error: string = '';
  exito: string = '';

  // 🔹 Variables configurables
  nombreEmpresa: string = 'Tragón Express';
  fondoUrl: string = 'https://images.unsplash.com/photo-1528715471579-d1e1a1c2f0b4?auto=format&fit=crop&w=1740&q=80';

  constructor(private fb: FormBuilder, private router: Router) {
    this.registroForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  registrarse() {
    if (this.registroForm.invalid) {
      this.error = 'Por favor, completá todos los campos correctamente.';
      this.exito = '';
      return;
    }

    this.error = '';
    this.exito = '¡Cuenta creada exitosamente!';
    setTimeout(() => this.router.navigate(['/login']), 1500);
  }
}
