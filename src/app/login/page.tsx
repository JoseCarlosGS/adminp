import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import LoginForm from '@/components/auth/login-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function LoginPage() {
  const logo = PlaceHolderImages.find((img) => img.id === 'adminpro-logo');

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-2xl">
          <CardHeader className="items-center space-y-4">
            {logo && (
              <Image
                src={logo.imageUrl}
                alt={logo.description}
                width={150}
                height={40}
                data-ai-hint={logo.imageHint}
                className="object-contain"
              />
            )}
            <CardTitle className="text-2xl">Iniciar Sesión en AdminPro</CardTitle>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
