import { Outlet } from 'react-router-dom';

export const AuthLayout = () => {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col bg-primary text-white p-10 justify-between">
        <div className="flex items-center gap-2 font-bold text-2xl">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
            ⚖️
          </div>
          Platform Migratory
        </div>
        <div>
          <h1 className="text-4xl font-bold mb-4">Regularización Extraordinaria 2026</h1>
          <p className="text-lg opacity-90 max-w-md">
            Gestiona tu proceso migratorio de manera simple, segura y 100% digital.
            Asesoría legal experta a tu alcance.
          </p>
        </div>
        <div className="text-sm opacity-70">
          © 2026 Platform Migratory. Todos los derechos reservados.
        </div>
      </div>
      <div className="flex items-center justify-center p-6 bg-background">
        <div className="w-full max-w-md space-y-8">
           <div className="lg:hidden flex items-center justify-center gap-2 font-bold text-xl mb-8">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
              ⚖️
            </div>
            Platform Migratory
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
};
