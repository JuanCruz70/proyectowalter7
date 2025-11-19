// Importa CommonModule que proporciona directivas comunes como *ngIf y *ngFor
import { CommonModule } from '@angular/common';
// Importa Component para definir un componente en Angular
import { Component } from '@angular/core';
// Importa RouterModule para poder usar funcionalidades de enrutamiento (como routerLink)
import { RouterModule } from '@angular/router';
// Importa el servicio del carrito que gestiona los productos agregados al carrito de compras
import { CarritoService } from '../../servicios/carrito.service';
// Importa el modelo Producto que define la estructura de un producto
import { Producto } from '../../modelos/producto.model';
// Importa el servicio de favoritos para gestionar los productos marcados como favoritos
import { FavoritosService } from '../../servicios/favoritos.service';
import { FormsModule } from '@angular/forms';

// Decorador @Component que define los metadatos del componente
@Component({
  // selector HTML que se usará para representar este componente
  selector: 'app-productos',

  // Define que este componente es standalone (no requiere un módulo Angular separado)
  standalone: true,

  // Módulos que se importan para usar dentro de este componente
  imports: [CommonModule, RouterModule, FormsModule],

  // Ruta al archivo HTML que define la vista del componente
  templateUrl: './productos.component.html',

  // Ruta al archivo CSS con los estilos específicos del componente
  styleUrl: './productos.component.css'
})

// Clase del componente ProductosComponent
export class ProductosComponent {
  textoFiltroActual: string = '';

  // Lista de productos que se mostrarán en la vista (debe completarse más abajo)
  Productos: Producto[] = [
    {
      id: 1,
      nombre: 'Hamburguesa doble carne',
      descripcion: '',
      precio: 14800,
      imagen:'/hamburguesadoblecarne.jpg',
      disponibilidad: true
    },
    {
      id: 2,
      nombre: 'Desayuno',
      descripcion: '',
      precio: 8300,
      imagen:'/Desayuno.webp',
      disponibilidad: true
    },
    {
      id: 3,
      nombre: 'Pizza muzzarella',
      descripcion: '',
      precio: 6700,
      imagen:'/Pizzamuzzarella.jpg',
      disponibilidad: true
    },
    {
      id: 4,
      nombre: 'Panchos',
      descripcion: '',
      precio: 4000,
      imagen:'/panchos.jpg',
      disponibilidad: true
    },
    {
      id: 5,
      nombre: 'Lomos',
      descripcion: '',
      precio: 13000,
      imagen:'/Lomo.jpg',
      disponibilidad: true
    },
    {
      id: 6,
      nombre: 'Postre',
      descripcion: '',
      precio: 9200,
      imagen:'/Postre.jpg',
      disponibilidad: true
    },
    {
      id: 7,
      nombre: 'Milanesa',
      descripcion: '',
      precio: 2100,
      imagen:'/milanesa.webp',
      disponibilidad: true
    },
    {
      id: 8,
      nombre: 'Hamburguesa con huevo',
      descripcion: '',
      precio: 11300,
      imagen:'/Hamburguesaconhuevo.jpg',
      disponibilidad: true
    },
     {
      id: 9,
      nombre: 'Pancho+Coca',
      descripcion: '',
      precio: 7500,
      imagen:'/panchomascoca.jpg',
      disponibilidad: true
    },
     {
      id: 10,
      nombre: 'Merienda',
      descripcion: '',
      precio: 8300,
      imagen:'/merienda.jpg',
      disponibilidad: true
    },
     {
      id: 11,
      nombre: 'Milanesa con pure',
      descripcion: '',
      precio: 5500,
      imagen:'/Milanesaconpure.jpg',
      disponibilidad: true
    },
     {
      id: 12,
      nombre: 'Pizza calabresa',
      descripcion: '',
      precio: 8000,
      imagen:'/pizzacalabresa.webp',
      disponibilidad: true
    },
  ];

  // Arreglo que contiene los productos que se muestran tras aplicar el filtro // Inicialmente contiene todos
  ProductosFiltrados: Producto[] = [...this.Productos];
  constructor(private CarritoService: CarritoService, private FavoritosService: FavoritosService) {}
  // Metodo para filtrar productos segund el texto que el usuario escribe en el filtro
  buscar(){
    // Pasa el texto del filtro a minusculas y elimina espacios al principio y al final
    const filtro = this.textoFiltroActual.toLowerCase().trim();
    if (!filtro) {
      // Si el filtro esta vacio, muestra todos los productos
      this.ProductosFiltrados = [...this.Productos];
    } else {
      // Si hay texto, filtra los productos cuyo nombre o descripcion contienen ese texto
      this.ProductosFiltrados = this.Productos.filter(p =>
        p.nombre.toLowerCase().includes(filtro) ||
        p.descripcion.toLowerCase().includes(filtro)
      );
    }
  }
    agregar(producto: Producto){
      this.CarritoService.agregarAlCarrito(producto);
      alert('Producto agregado al carrito');
    }

    agregarAFavoritos(producto: Producto) {
      //Llama al metodo del servicio para agregar el producto favoritos
      this.FavoritosService.agregarAFavoritos(producto);

      // Muestra un mensjae de confirmacion al usuario
      alert('Producto agregado a favoritos');
    }
    // Metodo para limpiar el filtro y mostrar nuevamente todos los productos 
    limpiarFiltro(){
      this.textoFiltroActual = ''; // Limpia el texto del filtro
      this.buscar(); // Actualiza la lista para mostrar todos los productos
    }
}
