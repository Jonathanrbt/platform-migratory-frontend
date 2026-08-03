import { Outlet } from 'react-router-dom';
import { BrandLogo } from '../common/BrandLogo';
import { ThemeToggle } from '../common/ThemeToggle';

export const AuthLayout = () => {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col relative overflow-hidden p-10 justify-between text-white bg-brand">
        <div
          className="pointer-events-none absolute inset-0 opacity-90"
          style={{
            background:
              'radial-gradient(120% 80% at 0% 0%, rgba(255,252,250,0.12) 0%, transparent 55%), linear-gradient(165deg, #243F68 0%, #1E3A5F 48%, #162B47 100%)',
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 flex items-center justify-between gap-4">
          <BrandLogo variant="onDark" size="lg" />
          <ThemeToggle variant="onDark" />
        </div>
        <div className="relative z-10 max-w-md">
          <h1 className="font-display text-4xl font-semibold tracking-tight mb-4 text-balance">
            Regularización Extraordinaria 2026
          </h1>
          <p className="text-lg text-white/85 leading-relaxed">
            Gestiona tu proceso migratorio de manera simple, segura y 100% digital.
            Asesoría legal experta a tu alcance.
          </p>
        </div>
        <div className="relative z-10 text-sm text-white/65">
          © 2026 Platform Migratory. Todos los derechos reservados.
        </div>
      </div>

      <div className="flex items-center justify-center p-6 bg-background relative">
        <div className="absolute top-4 right-4 lg:hidden">
          <ThemeToggle />
        </div>
        <div className="w-full max-w-md space-y-8">
          <div className="lg:hidden flex justify-center mb-2">
            <BrandLogo size="md" />
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
};
