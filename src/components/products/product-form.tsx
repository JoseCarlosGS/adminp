'use client';

import { useFormState, useFormStatus } from 'react-dom';
import {
  createProduct,
  updateProduct,
  type ProductFormState,
} from '@/app/lib/actions';
import { Product } from '@/app/lib/definitions';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

function SubmitButton({ type }: { type: 'create' | 'update' }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" aria-disabled={pending}>
      {pending
        ? type === 'create'
          ? 'Creando...'
          : 'Actualizando...'
        : type === 'create'
        ? 'Crear Producto'
        : 'Guardar Cambios'}
    </Button>
  );
}

export default function ProductForm({
  type,
  product,
  onSuccess,
}: {
  type: 'create' | 'update';
  product?: Product;
  onSuccess: () => void;
}) {
  const initialState: ProductFormState = { message: null, errors: {} };
  const action = type === 'create' ? createProduct : updateProduct;
  const [state, dispatch] = useFormState(action, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      if (state.status === 201 || state.status === 200) {
        toast({
          title: 'Éxito',
          description: state.message,
        });
        onSuccess();
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: state.message,
        });
      }
    }
  }, [state, toast, onSuccess]);

  return (
    <form action={dispatch} className="space-y-4">
      {product?.id && <input type="hidden" name="id" value={product.id} />}
      
      <div>
        <Label htmlFor="nombre">Nombre</Label>
        <Input id="nombre" name="nombre" defaultValue={product?.nombre} />
        {state.errors?.nombre && <p className="text-sm text-destructive mt-1">{state.errors.nombre[0]}</p>}
      </div>

      <div>
        <Label htmlFor="descripcion">Descripción</Label>
        <Textarea id="descripcion" name="descripcion" defaultValue={product?.descripcion} />
        {state.errors?.descripcion && <p className="text-sm text-destructive mt-1">{state.errors.descripcion[0]}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="precio">Precio</Label>
          <Input id="precio" name="precio" type="number" step="0.01" defaultValue={product?.precio} />
          {state.errors?.precio && <p className="text-sm text-destructive mt-1">{state.errors.precio[0]}</p>}
        </div>
        <div>
          <Label htmlFor="stock">Stock</Label>
          <Input id="stock" name="stock" type="number" defaultValue={product?.stock} />
          {state.errors?.stock && <p className="text-sm text-destructive mt-1">{state.errors.stock[0]}</p>}
        </div>
      </div>
      
      <div>
        <Label htmlFor="categoria">Categoría</Label>
        <Input id="categoria" name="categoria" defaultValue={product?.categoria} />
        {state.errors?.categoria && <p className="text-sm text-destructive mt-1">{state.errors.categoria[0]}</p>}
      </div>

      <SubmitButton type={type} />
    </form>
  );
}
