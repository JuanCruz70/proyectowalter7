import { Component } from '@angular/core';

@Component({
  selector: 'app-novedades',
  templateUrl: './novedades.component.html',
  styleUrls: ['./novedades.component.css']
})
export class NovedadesComponent {

  modalAbierto: boolean = false;

  abrirModal() {
    this.modalAbierto = true;
  }

  cerrarModal(event?: Event) {
    // Cierra solo si se hace click fuera del contenido del modal
    if (!event || (event && (event.target as HTMLElement).classList.contains('modal'))) {
      this.modalAbierto = false;
    }
  }

}
