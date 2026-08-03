import { Toaster } from 'sonner';
import { useTheme } from '../../hooks/useTheme';

export const ThemedToaster = () => {
  const { theme } = useTheme();

  return <Toaster richColors position="top-right" theme={theme} />;
};
