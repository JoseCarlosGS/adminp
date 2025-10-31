import { getSession } from '@/app/lib/auth';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { LayoutDashboard, Package } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import SidebarNav from './sidebar-nav';

export default async function AppSidebar() {
  const session = await getSession();
  const userRole = session?.user?.rol;
  const logo = PlaceHolderImages.find((img) => img.id === 'adminpro-logo');

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard /> },
    { href: '/dashboard/products', label: 'Productos', icon: <Package />, requiredRole: 'admin' },
  ].filter(item => !item.requiredRole || item.requiredRole === userRole);

  return (
    <Sidebar>
      <SidebarHeader>
        {logo && (
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
            <Image
              src={logo.imageUrl}
              alt={logo.description}
              width={120}
              height={30}
              data-ai-hint={logo.imageHint}
              className="object-contain"
            />
          </Link>
        )}
      </SidebarHeader>
      <SidebarContent>
        <SidebarNav navItems={navItems} />
      </SidebarContent>
      <SidebarFooter>
        <p className="text-xs text-sidebar-foreground/50 text-center group-data-[collapsible=icon]:hidden">
          © {new Date().getFullYear()} AdminPro
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
