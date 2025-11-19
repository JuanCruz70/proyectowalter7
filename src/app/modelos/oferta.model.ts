export interface Oferta{
    id: number;
    nombre: string;
    descripcion: string;
    precio: number;
    imagen: string;
    disponibilidad: boolean;
    cantidad?: number;
} 