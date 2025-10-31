
'use server'

import { z } from 'zod'
import { USERS, PRODUCTS } from '@/app/lib/data'
import { Product } from '@/app/lib/definitions'
import { createSession, deleteSession } from '@/app/lib/auth'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

const LoginSchema = z.object({
  username: z.string().min(1, 'El nombre de usuario es requerido.'),
  password: z.string().min(1, 'La contraseña es requerida.'),
})

export type LoginState = {
  errors?: {
    username?: string[]
    password?: string[]
  }
  message?: string | null
  status?: number
}

export async function login(
  prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const validatedFields = LoginSchema.safeParse(
    Object.fromEntries(formData.entries())
  )

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Campos inválidos.',
      status: 400,
    }
  }

  const { username, password } = validatedFields.data
  const user = USERS.find(
    (u) => u.username === username && u.password === password
  )

  if (!user) {
    return {
      message: 'Credenciales incorrectas.',
      status: 401,
    }
  }

  await createSession(user)
  // Redirect is handled in a try/catch block as it throws an error
  redirect('/dashboard')
}

export async function logout() {
  await deleteSession()
  redirect('/login')
}

const ProductSchema = z.object({
  id: z.coerce.number().optional(),
  nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres.'),
  descripcion: z.string().min(1, 'La descripción es requerida.'),
  precio: z.coerce
    .number()
    .positive('El precio debe ser un número positivo.'),
  stock: z.coerce
    .number()
    .int()
    .nonnegative('El stock no puede ser negativo.'),
  categoria: z.string().min(1, 'La categoría es requerida.'),
})

export type ProductFormState = {
  errors?: {
    nombre?: string[]
    descripcion?: string[]
    precio?: string[]
    stock?: string[]
    categoria?: string[]
  }
  message?: string | null
  status?: number
}

export async function createProduct(
  prevState: ProductFormState,
  formData: FormData
): Promise<ProductFormState> {
  const validatedFields = ProductSchema.safeParse(
    Object.fromEntries(formData.entries())
  )

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Campos inválidos.',
      status: 400,
    }
  }

  const newProduct: Product = {
    id: Math.max(...PRODUCTS.map((p) => p.id)) + 1,
    ...validatedFields.data,
  }

  PRODUCTS.unshift(newProduct)

  revalidatePath('/dashboard/products')
  return { message: 'Producto creado con éxito.', status: 201 }
}

export async function updateProduct(
  prevState: ProductFormState,
  formData: FormData
): Promise<ProductFormState> {
  const validatedFields = ProductSchema.safeParse(
    Object.fromEntries(formData.entries())
  )

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Campos inválidos.',
      status: 400,
    }
  }
  
  const { id, ...productData } = validatedFields.data

  const productIndex = PRODUCTS.findIndex((p) => p.id === id)

  if (productIndex === -1) {
    return { message: 'Producto no encontrado.', status: 404 }
  }

  PRODUCTS[productIndex] = { ...PRODUCTS[productIndex], ...productData }

  revalidatePath('/dashboard/products')
  return { message: 'Producto actualizado con éxito.', status: 200 }
}

export async function deleteProduct(productId: number) {
  const productIndex = PRODUCTS.findIndex((p) => p.id === productId)

  if (productIndex === -1) {
    return { message: 'Producto no encontrado.', status: 404 }
  }

  PRODUCTS.splice(productIndex, 1)

  revalidatePath('/dashboard/products')
  return { message: 'Producto eliminado con éxito.', status: 200 }
}

export async function getProducts(query: string, currentPage: number, itemsPerPage: number) {
    const filteredProducts = PRODUCTS.filter(product =>
        product.nombre.toLowerCase().includes(query.toLowerCase()) ||
        product.categoria.toLowerCase().includes(query.toLowerCase())
    );

    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const paginatedProducts = filteredProducts.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return { products: paginatedProducts, totalPages };
}
