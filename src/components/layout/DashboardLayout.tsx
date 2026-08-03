import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Users,
  Files,
  LogOut,
  Menu,
  X,
  Bell
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { Modal } from '../ui/Modal';
import { useAuth } from '../../hooks/useAuth';
import { NotificationDropdown } from './NotificationDropdown';
import { ClientNotificationDropdown } from './ClientNotificationDropdown';
import { useActiveExpediente } from '../../hooks/useActiveExpediente';
import { ClientProgressBanner } from './ClientProgressBanner';
import { WhatsAppButton } from '../common/WhatsAppButton';
import { BrandLogo } from '../common/BrandLogo';
import { ThemeToggle } from '../common/ThemeToggle';

export const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { activeExpedienteId, setActiveExpedienteId } = useActiveExpediente();
  const role = user?.role || 'Cliente';

  const handleLogout = () => {
    setShowLogoutModal(false);
    setActiveExpedienteId(null);
    logout();
    navigate('/auth/login');
  };

  const clientLinks = [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/cliente/dashboard' },
    { icon: FileText, label: 'Mi Solicitud', to: '/cliente/wizard' },
    { icon: Users, label: 'Grupo Familiar', to: '/cliente/grupo-familiar' },
    { icon: Files, label: 'Documentos', to: '/cliente/documentos' },
  ];

  const lawyerLinks = [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/abogado/dashboard' },
    { icon: Users, label: 'Clientes', to: '/abogado/clientes' },
    ...(activeExpedienteId ? [{ icon: Files, label: 'Expediente Activo', to: `/abogado/expedientes/${activeExpedienteId}` }] : []),
    { icon: Bell, label: 'Comunicación', to: '/abogado/comunicacion' },
  ];

  const links = (role === 'Abogado' || role === 'admin') ? lawyerLinks : clientLinks;

  return (
    <div className="h-screen bg-background flex overflow-hidden">
      <Modal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleLogout}
        title="Cerrar Sesión"
        description="¿Estás seguro de que deseas salir de la aplicación? Deberás volver a introducir tus credenciales para acceder."
        confirmText="Sí, cerrar sesión"
        cancelText="No, mantener sesión"
        variant="danger"
      />

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-foreground/40 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside className={cn(
        "fixed lg:static inset-y-0 left-0 z-50 w-64 flex-shrink-0 bg-surface border-r border-border transform transition-transform duration-200 ease-out lg:transform-none flex flex-col",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="h-16 flex items-center px-4 border-b border-border">
          <BrandLogo size="sm" className="min-w-0" />
          <button
            className="ml-auto lg:hidden text-muted hover:text-foreground"
            onClick={() => setIsSidebarOpen(false)}
            aria-label="Cerrar menú"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted hover:bg-background hover:text-foreground"
              )}
            >
              <link.icon size={18} />
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <button
            onClick={() => setShowLogoutModal(true)}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-error hover:bg-error/10 transition-colors duration-150"
          >
            <LogOut size={18} />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-surface border-b border-border flex items-center justify-between px-4 lg:px-8">
          <button
            className="lg:hidden text-muted p-2 -ml-2 hover:text-foreground"
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Abrir menú"
          >
            <Menu size={24} />
          </button>

          <div className="flex items-center gap-2 sm:gap-3 ml-auto">
            <ThemeToggle />
            {role === 'Abogado' || role === 'admin' ? (
              <NotificationDropdown />
            ) : (
              <ClientNotificationDropdown />
            )}
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
              {user?.firstName?.[0]}{user?.lastName?.[0]}
            </div>
          </div>
        </header>

        {role === 'Cliente' && <ClientProgressBanner />}

        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
        {role === 'Cliente' && <WhatsAppButton />}
      </div>
    </div>
  );
};
