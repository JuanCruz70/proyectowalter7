import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Producto } from '../modelos/producto.model';

@Injectable({
  providedIn: 'root'
})
export class FavoritosService {
  // Se declara un Subject de tipo BehaviorSubject que almacena un array de productos
  // Inicialmente esta vacio ([]). Es privado para que no se acceda directamente desde otros componentes.
  private favoritosSubject = new BehaviorSubject<Producto[]>([]);

  // Se expone al observable para que otros componentes puedan suscribirse y reaccionar a los cambios.
  favoritos$ = this.favoritosSubject.asObservable();

  // Metodo para agregar un producto a la lista de favoritos
  agregarAFavoritos(producto: Producto) {
    // Se obtiene la lista actual de favoritos
    const favoritos = this.favoritosSubject.getValue();

    // Se verifica si el producto ya existe en la lista(por ID)
    const existe = favoritos.find(p => p.id === producto.id);

    // Si el producto no esta en la lista, se agrega y se actualiza el estado del BehaviorSubject
    if (!existe) {
      this.favoritosSubject.next([...favoritos, producto]);
    }
  }

  // Metodo para eliminar un producto de la lista de favoritos segun su ID
  eliminarDeFavoritos(productoId: number) {
    // Se filtran los productos dejando afuera el que tiene el ID que se quiere eliminar
    const actualizados = this.favoritosSubject.getValue().filter(p => p.id !== productoId);

    // Se actualiza el BehaviorSubject con la nueva lista de favoritos
    this.favoritosSubject.next(actualizados);
  }

  // Metodo para vaciar completamente la lista de favoritos
  vaciarFavoritos() {
    // Se actualiza el BehaviorSubject con un array vacio
    this.favoritosSubject.next([]);
  }

}
