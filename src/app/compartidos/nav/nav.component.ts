import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CarritoService } from '../../servicios/carrito.service';
import { Producto } from '../../modelos/producto.model';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css'],
})
export class NavComponent implements OnInit {
 // Variable que almacena la cantidad total de productos en el carrito
cantidadProductos: number = 0;

// Indica si el modo oscuro esta activado o no
modoOscuroActivado = false;

// Constructor donde inyectamos el servicio del carrito
constructor(private carritoService: CarritoService) {}

// Método que se ejecuta automáticamente cuando se inicializa el componente
ngOnInit(): void {
  // Nos suscribimos al observable del carrito que emite los cambios del contenido del carrito
  this.carritoService.carrito$.subscribe({
    
    // Si la suscripción recibe un nuevo valor (una lista de productos)
    next: (productos) => {
      // Se calcula la cantidad total de productos sumando las cantidades individuales
      // reduce recorre el arreglo acumulando la suma de item.cantidad
      this.cantidadProductos = productos.reduce((total, item) => total + item.cantidad, 0);
    },

    // Si ocurre un error durante la suscripción (por ejemplo, falla al obtener los datos)
    error: (err) => {
      // Se muestra un mensaje de error en la consola para depurar
      console.error('Error al obtener el carrito', err);
      
      // Se asigna 0 como valor por defecto a cantidadProductos en caso de error
      this.cantidadProductos = 0;
    },
  });
  // Al inciar, recuperamos del localStorage si el usuario ya habia activado el modo oscuro antes
  if (typeof window !== 'undefined' && window.localStorage) {
    this.modoOscuroActivado = localStorage.getItem('modoOscuro') === 'true';
  }
  
  // Aplicamos el modo oscuro/claro segun el valor recuperado
  this.aplicarModoOscuro();
}

// Metodo que se ejecuta al hacer clic en el boton de modo claro/oscuro
alternarModoOscuro(){
  // Cambiamos el valor al opuesto
  this.modoOscuroActivado = !this.modoOscuroActivado;

  // Guardamos el nuevo valor en localStorage si estamos en el navegador
  if (typeof window !== 'undefined' && window.localStorage) {
    localStorage.setItem('modoOscuro', String(this.modoOscuroActivado));
  }

  // Aplicamos el modo correspondiente (agregando o quitando la clase)
  this.aplicarModoOscuro();
}

// Metodo privado que aplica o quita el modo oscuro segund el valor de 'modoOscuroActivado'
private aplicarModoOscuro(){
  // Verificamos que estemos en un entorno deonde existe 'document' (es decir, en el navegadore)
  if (typeof document !== 'undefined') {
    // Si el modo oscuro esta activado...
    if (this.modoOscuroActivado) {
      // ...agregamos la clase 'dark-mode' al body del documento
      // Esto hace que se apliquen todos los estilos definidos en CSS para el modo oscuro
      document.body.classList.add('dark-mode');
    } else {
      // Si el modo oscuro NO esta activado, quitamos la clase 'dark-mode' del body
      // Asi vuelve al modo claro
      document.body.classList.remove('dark-mode');
    }
  }
}

// Método que se ejecuta cuando el usuario hace clic en el ícono del carrito
onCarritoClick() {
  console.log('Carrito clicked'); // Muestra un mensaje en la consola como respuesta al clic
}

}