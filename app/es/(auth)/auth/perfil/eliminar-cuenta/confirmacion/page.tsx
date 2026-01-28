'use client';

import { useRouter } from 'next/navigation';
import ButtonBack from '@/src/modules/shared/presentation/components/ui/ButtonBack'; 
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { Check } from 'lucide-react'; 
import { ButtonCustom } from '@/src/modules/shared/presentation/components/ui/ButtonCustom';

export default function ConfirmacionEliminarCuentaPage() {
  const router = useRouter();
  const { isDark } = useDarkTheme();

  const closureSummary = [
    { count: 16, label: "Cantidad de solicitudes realizadas" },
    { count: 46, label: "Cantidad de recompensa obtenidas en SwaplyAr" },
    { count: 0, label: "Órdenes o solicitudes en curso" }
  ];

  const handleContinue = () => {
    router.push('/es/auth/perfil/eliminar-cuenta/cuenta-cerrada');
  };

  return (
    // Contenedor Responsive: Móvil centrado/limitado, Desktop alineado izquierda/ancho 1000px
    <div className="w-full max-w-[358px] md:max-w-[1000px] animate-fade-in bg-transparent relative z-10 mt-6 md:mt-[47px] px-4 md:pl-5 mx-auto md:mx-0">
      
      {/* 1. Header: Botón Atrás + Título */}
      <div className="relative mb-6 md:mb-10 flex items-start md:items-center justify-start">
        <ButtonBack 
          onClick={() => router.back()} 
          isDark={isDark}
          // Ajuste fino para alinear flecha en móvil
          className="!absolute left-0 top-1 md:top-auto -ml-2" 
        />
        {/* Título: Escala de 24px (Móvil) a 40px (Desktop) */}
        <h1 className="text-left pl-10 md:pl-16 text-2xl md:text-[40px] font-medium leading-[1.2] font-titleFont text-lightText dark:text-custom-whiteD">
          Tu cuenta está lista para el cierre
        </h1>
      </div>

      {/* 2. Tarjeta de Resumen */}
      <div className="w-full mb-8 md:mb-10 rounded-[16px] bg-custom-whiteD-500 dark:bg-custom-grayD-800 
                      px-[10px] py-[24px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] flex flex-col gap-[10px]">
        
        {closureSummary.map((item, index) => (
          <div key={index} className="flex items-start gap-3 md:gap-4 px-2 md:px-4">
            <div className="mt-1 shrink-0">
               <Check className="h-5 w-5 md:h-6 md:w-6 text-black dark:text-white" strokeWidth={1.5} />
            </div>
            
            {/* Texto lista: Escala de lg (Móvil) a 24px (Desktop) */}
            <p className="font-textFont font-light text-lg md:text-[24px] leading-tight text-lightText dark:text-custom-whiteD">
              <span className="font-normal mr-2">{item.count}</span>
              {item.label}
            </p>
          </div>
        ))}
      </div>

      {/* 3. Párrafo descriptivo */}
      <p className="mb-8 md:mb-10 max-w-[934px] font-textFont font-light text-lg md:text-[24px] leading-[1.3] md:leading-[1.2] text-lightText dark:text-custom-whiteD">
        Tu cuenta de actividades de SwaplyAr se cerró correctamente.
        Para completar el proceso de cierre de la cuenta, completa la autenticación de seguridad.
      </p>

      {/* 4. Botón Continuar */}
      <div className="flex justify-center md:justify-start mb-8"> 
        <ButtonCustom
          title="Continuar"
          onClick={handleContinue}
          className={`
            w-full md:w-auto min-w-[224px] !rounded-full py-3 text-lg
            transition-colors duration-200
            
            /* Light Mode */
            bg-custom-blue-800 text-white hover:bg-custom-blue-600
            
            /* Dark Mode (Estilo Beige + Texto Oscuro) */
            dark:bg-custom-whiteD dark:text-lightText dark:hover:bg-white
          `}
        />
      </div>
    </div>
  );
}