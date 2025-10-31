export type User = {
  username: string;
  password?: string;
  rol: 'admin' | 'user';
};

export type Product = {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  categoria: string;
};
