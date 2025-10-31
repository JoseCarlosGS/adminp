import { getSession } from "@/app/lib/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DashboardPage() {
  const session = await getSession();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Bienvenido a AdminPro</h1>
      <Card>
        <CardHeader>
          <CardTitle>Hola, {session?.user?.username || 'Usuario'}!</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Has iniciado sesión como <strong>{session?.user?.rol}</strong>.
            Usa la barra lateral para navegar por la aplicación.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
