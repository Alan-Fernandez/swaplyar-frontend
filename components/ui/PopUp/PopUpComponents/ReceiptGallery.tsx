import { useState } from 'react';
import { ReceiptHeader } from './ReceiptHeader';
import { Check, X } from 'lucide-react';

interface ReceiptGalleryProps {
  images: string[];
  isDark?: boolean;
}

/**
 * Componente de galería interactiva para mostrar ejemplos de comprobantes
 * Permite hacer click en las imágenes para ampliarlas
 */
export const ReceiptGallery: React.FC<ReceiptGalleryProps> = ({ images, isDark }) => {
  const [expandedImage, setExpandedImage] = useState<{ url: string; index: number } | null>(null);

  const handleImageClick = (imageUrl: string, index: number) => {
    setExpandedImage({ url: imageUrl, index });
  };

  const handleCloseExpanded = (e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedImage(null);
  };

  const isAccepted = expandedImage?.index === 0;

  return (
    <>
      {/* Galería de imágenes */}
      <div className="flex h-[224px] w-full justify-center gap-6 sm-phone:h-[325px] sm-phone:gap-12 sm-tablet2:h-[445px]">
        {images.slice(0, 2).map((imageUrl, index) => (
          <div key={index} className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              onClick={() => handleImageClick(imageUrl, index)}
              src={imageUrl}
              alt={`Ejemplo de comprobante ${index + 1}`}
              className={`rounded-xl border-[3px] ${index === 0 ? 'border-custom-green' : 'border-errorColorDark'} h-[224px] w-[106px] object-contain sm-phone:h-[324px] sm-phone:w-[153px] sm-tablet2:h-[445px] sm-tablet2:w-[210px]`}
            />
            {index === 0 ? (
              <div className="absolute bottom-2 right-2 flex size-5 items-center justify-center rounded-full bg-green-700">
                <Check size={16} className="text-white" />
              </div>
            ) : (
              <div className="absolute bottom-2 right-2 flex size-5 items-center justify-center rounded-full bg-errorColorDark">
                <X size={16} className="text-white" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Modal de imagen expandida */}
      {expandedImage && (
        <div
          className="absolute inset-0 z-[9999] h-full w-full !max-w-[350px] self-center justify-self-center rounded-xl !px-4 !py-6 dark:bg-custom-grayD-800 sm-phone:!max-w-[510px] sm-phone:!px-6 navbar-desktop:!max-w-[556px]"
          onClick={handleCloseExpanded}
        >
          <ReceiptHeader onClose={() => handleCloseExpanded} />
          <div
            className={`${isDark ? 'bg-custom-grayD-800' : 'bg-custom-whiteD-500'} relative flex h-[90%] flex-col items-center gap-2 sm-phone:h-[92%]`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={expandedImage.url}
              alt="Comprobante ampliado"
              className="flex h-[inherit] flex-1 rounded-lg object-contain"
            />
            <div
              className={`inline-flex max-w-max items-center gap-2 rounded-full px-4 py-2 text-white ${
                isAccepted ? 'bg-green-700' : 'bg-errorColorDark'
              }`}
            >
              {isAccepted ? (
                <>
                  <Check size={20} />
                  <span className="font-textFont text-sm font-semibold">Imagen aceptada</span>
                </>
              ) : (
                <>
                  <X size={20} />
                  <span className="font-textFont text-sm font-semibold text-white">Imagen no aceptada</span>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
