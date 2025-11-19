import { Routes } from '@angular/router';
import { InicioComponent } from './paginas/inicio/inicio.component';
import { ProductosComponent } from './paginas/productos/productos.component';
import { OfertasComponent } from './paginas/ofertas/ofertas.component';
import { ContactoComponent } from './paginas/contacto/contacto.component';
import { QuienesSomosComponent } from './paginas/quienes-somos/quienes-somos.component';
import { CarritoComponent } from './compartidos/carrito/carrito.component';
import { CompraComponent } from './paginas/compra/compra.component';
import { FavoritosComponent } from './compartidos/favoritos/favoritos.component';
import { InicioSesionComponent } from './auth/inicio-sesion/inicio-sesion.component';
import { RegistroComponent } from './auth/registro/registro.component';
import { NovedadesComponent } from './paginas/novedades/novedades.component';


export const routes: Routes = [
    { path: 'inicio', component: InicioComponent},
    { path: 'productos' , component: ProductosComponent},
    { path: 'ofertas' , component: OfertasComponent},
    { path: 'contacto' , component: ContactoComponent},
    { path: 'quienes-somos', component: QuienesSomosComponent },
    { path: 'carrito', component: CarritoComponent},
    { path: 'favoritos', component: FavoritosComponent},
    { path: 'compra', component: CompraComponent},
    { path: 'iniciarSesion', component: InicioSesionComponent },
    { path: 'registro', component: RegistroComponent },
    { path: 'novedades', component: NovedadesComponent },
    { path: '**' , redirectTo: 'inicio' , pathMatch: 'full'},

];