// Importa el CommonModule para usar directivas comunes como *ngIf y *ngFor
import { CommonModule } from '@angular/common';

// Importa Component para definir un nuevo componente en Angular
import { Component } from '@angular/core';

// Importa RouterModule para poder usar funcionalidades de navegación (por ejemplo, routerLink)
import { RouterModule } from '@angular/router';

// Importa el modelo Oferta que define la estructura de una oferta
import { Oferta } from '../../modelos/oferta.model';

// Importa el servicio del carrito que permite agregar productos/ofertas al carrito
import { CarritoService } from '../../servicios/carrito.service';

// Importa el servicio de favoritos que permite marcar productos/ofertas como favoritos
import { FavoritosService } from '../../servicios/favoritos.service';

// Decorador que define los metadatos del componente
@Component({
  // Selector que se usará en el HTML para representar este componente (ej: <app-ofertas></app-ofertas>)
  selector: 'app-ofertas',

  // Módulos que este componente necesita para funcionar (como directivas y enrutamiento)
  imports: [CommonModule, RouterModule],

  // Ruta al archivo HTML que contiene la plantilla del componente
  templateUrl: './ofertas.component.html',

  // Ruta al archivo CSS que contiene los estilos específicos de este componente
  styleUrl: './ofertas.component.css'
})
export class OfertasComponent {
  Ofertas: Oferta[]=[
    {
      id: 1,
      nombre: 'Hamburguesa+fritas+coca',
      descripcion: '',
      precio: 17000,
      imagen:'/Hamburguesamasfritaycoca.jpg',
      disponibilidad: true
    },
    {
      id: 2,
      nombre: 'Milanesa con huevo+fritas',
      descripcion: '',
      precio: 8300,
      imagen:'/milanesaconhuevoyfritas.webp',
      disponibilidad: true
    },
    {
      id: 3,
      nombre: 'Paletas Helado 2x1',
      descripcion: '',
      precio: 3600,
      imagen:'/paletahelado.png',
      disponibilidad: true
    },
    {
      id: 4,
      nombre: 'Panchos 2x1',
      descripcion: '',
      precio: 7000,
      imagen:'/panchooferta.jpg',
      disponibilidad: true
    },
    {
      id: 5,
      nombre: 'Lomo+fritas',
      descripcion: '',
      precio: 16800,
      imagen:'/lomomasfritas.jpg',
      disponibilidad: true
    },
    {
      id: 6,
      nombre: 'Desayuno',
      descripcion: '',
      precio: 8300,
      imagen:'/Desayuno.webp',
      disponibilidad: true
    },
    {
      id: 7,
      nombre: '3 hamburguesas+fritas',
      descripcion: '',
      precio: 18950,
      imagen:'/treshamburguesasconfritas.avif',
      disponibilidad: true
    },
    {
      id: 8,
      nombre: 'Licuado de frutilla y banana',
      descripcion: '',
      precio: 3500,
      imagen:'/licuadodefrutillaybanana.jpg',
      disponibilidad: true
    },
  ];
constructor(private CarritoService: CarritoService, private FavoritosService: FavoritosService) {}

    agregar(oferta: Oferta){
      this.CarritoService.agregarAlCarrito(oferta);
      alert('Producto agregado al carrito');
    }

    agregarAFavoritos(oferta: Oferta) {
      //Llama al metodo del servicio para agregar el producto favoritos
      this.FavoritosService.agregarAFavoritos(oferta);

      // Muestra un mensjae de confirmacion al usuario
      alert('Producto agregado a favoritos');
    }
}
