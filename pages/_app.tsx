import { appWithTranslation } from "next-i18next";
import type { AppProps } from 'next/app';
import { AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { useLoaderStore } from '@/shared/stores/loader.store';
import { useLenisStore } from '@/shared/stores/lenis.store';
import type { NextPageWithLayout } from '@/shared/interfaces/page.interface';
import { MaintenanceModal } from '@/shared/components/maintenance-modal/MaintenanceModal';
import { CustomScrollbar } from '@/shared/components/custom-scrollbar/CustomScrollbar';

import './globals.css';

type AppPropsWithLayout = AppProps & { Component: NextPageWithLayout };

function MyApp({ Component, pageProps, router }: AppPropsWithLayout) {
    const setIsLoading = useLoaderStore( state => state.setIsLoading );
    const [queryClient] = useState(() => new QueryClient());
    //Scroll smoth
    useEffect(() => {
        let lenis: any;
        let rafId: number;
      
        import('lenis').then(({ default: Lenis }) => {
          lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            lerp: 0.1,
          });

          useLenisStore.getState().setLenis(lenis);  
      
          const raf = (time: number) => {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
          };
      
          rafId = requestAnimationFrame(raf);
        });
      
        return () => {
          if (rafId) cancelAnimationFrame(rafId);
          if (lenis) lenis.destroy();
        };
    }, []);

    // Hidde loader 
    useEffect(() => {
        setIsLoading();
    }, [setIsLoading]);

    return (
      <QueryClientProvider client={queryClient}>
          {/* Páginas con layout persistente (panel admin): el layout gestiona sus propias transiciones. */}
          {Component.getLayout ? (
              Component.getLayout(<Component {...pageProps} />)
          ) : (
              <>
                  <AnimatePresence mode='wait'>
                      <Component key={router.route} {...pageProps} />
                  </AnimatePresence>
                  {/* Fuera de la transición de páginas: el aviso no se desmonta al navegar. */}
                  <MaintenanceModal />
              </>
          )}
          {/* Sustituye a la barra nativa (oculta en globals.css) en todas las páginas. */}
          <CustomScrollbar />
          <SpeedInsights />
      </QueryClientProvider>
    )
}

export default appWithTranslation(MyApp);