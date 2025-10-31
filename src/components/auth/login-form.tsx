'use client'

import { useFormState, useFormStatus } from 'react-dom'
import { login, type LoginState } from '@/app/lib/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useEffect } from 'react'
import { useToast } from '@/hooks/use-toast'
import { LogIn } from 'lucide-react'

function LoginButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" className="w-full" aria-disabled={pending}>
      {pending ? 'Iniciando sesión...' : 'Iniciar Sesión'}
      <LogIn />
    </Button>
  )
}

export default function LoginForm() {
  const initialState: LoginState = { message: null, errors: {}, status: 0 }
  const [state, dispatch] = useFormState(login, initialState)
  const { toast } = useToast()

  useEffect(() => {
    if (state.message && state.status && state.status !== 200) {
      toast({
        variant: 'destructive',
        title: 'Error de autenticación',
        description: state.message,
      })
    }
  }, [state, toast])

  return (
    <form action={dispatch} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="username">Usuario</Label>
        <Input
          id="username"
          name="username"
          placeholder="admin"
          required
          aria-describedby="username-error"
        />
        <div id="username-error" aria-live="polite" aria-atomic="true">
          {state.errors?.username &&
            state.errors.username.map((error: string) => (
              <p className="mt-2 text-sm text-destructive" key={error}>
                {error}
              </p>
            ))}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Contraseña</Label>
        <Input
          id="password"
          name="password"
          type="password"
          placeholder="admin123"
          required
          aria-describedby="password-error"
        />
        <div id="password-error" aria-live="polite" aria-atomic="true">
          {state.errors?.password &&
            state.errors.password.map((error: string) => (
              <p className="mt-2 text-sm text-destructive" key={error}>
                {error}
              </p>
            ))}
        </div>
      </div>
      <LoginButton />
    </form>
  )
}
