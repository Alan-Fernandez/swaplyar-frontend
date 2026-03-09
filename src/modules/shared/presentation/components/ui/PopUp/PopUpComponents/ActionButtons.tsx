import Swal from 'sweetalert2';
import { ChevronLeft } from 'lucide-react';
import { PopUpButton } from './PopUpButton';
import { IActionButton } from '../types';

interface ActionButtonsProps {
  isDark?: boolean;
  actionButton?: IActionButton;
}

import NotificationButtonBack from '../../SafeButtonBack';

export const ActionButtons: React.FC<ActionButtonsProps> = ({ isDark, actionButton }) => {
  // Configuración común del botón de volver
  const backButton = (
    <NotificationButtonBack
      isDark={isDark}
      onClick={() => Swal.close()}
      className="!mx-0" // Override del mx-auto por defecto para alineación correcta
    />
  );

  // Si no hay botón de acción, solo mostrar el botón de volver centrado
  if (!actionButton) {
    return (
      <div className="flex items-center justify-center">
        {backButton}
      </div>
    );
  }

  // Si hay botón de acción, mostrar ambos con justify-between
  return (
    <div className="flex w-full items-center justify-between gap-4 px-2">
      {/* Botón de volver */}
      <div className="flex-none">
        {backButton}
      </div>

      {/* Botón de acción */}
      <div className="flex flex-1 justify-end">
        <PopUpButton
          text={actionButton.text}
          onClick={actionButton.onClick}
          isDark={isDark}
          variant={actionButton.style}
        />
      </div>
    </div>
  );
};
