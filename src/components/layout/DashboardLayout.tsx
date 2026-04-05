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
    // Only show Expedientes if there's an active case
    ...(activeExpedienteId ? [{ icon: Files, label: 'Expediente Activo', to: `/abogado/expedientes/${activeExpedienteId}` }] : []),
    { icon: Bell, label: 'Comunicación', to: '/abogado/comunicacion' },
  ];

  const links = (role === 'Abogado' || role === 'admin') ? lawyerLinks : clientLinks;

  return (
    <div className="h-screen bg-background flex overflow-hidden">
      {/* Logout Confirmation Modal */}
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

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed lg:static inset-y-0 left-0 z-50 w-64 flex-shrink-0 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out lg:transform-none flex flex-col",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="h-16 flex items-center px-6 border-b border-gray-100">
          <div className="flex items-center gap-2 font-bold text-xl text-primary">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white text-sm">
              PM
            </div>
            <span>Migratory</span>
          </div>
          <button 
            className="ml-auto lg:hidden text-gray-500"
            onClick={() => setIsSidebarOpen(false)}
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
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive 
                  ? "bg-primary/10 text-primary" 
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <link.icon size={18} />
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={() => setShowLogoutModal(true)}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-error hover:bg-error/10 hover:text-error transition-all duration-200"
          >
            <LogOut size={18} />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8">
          <button 
            className="lg:hidden text-gray-500 p-2 -ml-2"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>

          <div className="flex items-center gap-4 ml-auto">
            {role === 'Abogado' || role === 'admin' ? (
              <NotificationDropdown />
            ) : (
              <ClientNotificationDropdown />
            )}
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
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
