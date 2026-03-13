'use client';

import { CloudUpload, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { UseFormWatch } from 'react-hook-form';
import { useStepperStore } from '@/src/modules/transactions/application/stores/stateStepperStore';

export interface FileUploadProps {
  label?: string;
  restRegister?: any;
  watch?: UseFormWatch<any>;
  handleChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  previewImages?: string[];
  onRemoveImage?: (index: number) => void;
  error?: string;
  isDark?: boolean;
  accept?: string;
  maxSizeText?: string;
  showPreview?: boolean;
  className?: string;
  maxSizeMB?: number;
  disabled?: boolean;
  name?: string;
  maxFiles?: number;
}

/**
 * Componente reutilizable para subir múltiples archivos con preview
 * Funciona con react-hook-form usando restRegister
 *
 * @example
 * ```tsx
 * const { register } = useForm();
 * const { onChange, ...restRegister } = register('images', { required: true });
 * const [previewImages, setPreviewImages] = useState<string[]>([]);
 *
 * const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
 *   const files = Array.from(event.target.files || []);
 *   const newPreviews = files.map(file => {
 *     if (file.type.startsWith('image/')) {
 *       return URL.createObjectURL(file);
 *     }
 *     return null;
 *   }).filter(Boolean) as string[];
 *
 *   setPreviewImages(prev => [...prev, ...newPreviews].slice(0, 5));
 *   onChange(event);
 * };
 *
 * const handleRemove = (index: number) => {
 *   setPreviewImages(prev => prev.filter((_, i) => i !== index));
 * };
 *
 * <FileUpload
 *   label="Imágenes"
 *   name="images"
 *   restRegister={restRegister}
 *   watch={watch}
 *   handleChange={handleChange}
 *   previewImages={previewImages}
 *   onRemoveImage={handleRemove}
 *   error={errors.images ? 'Este campo es obligatorio' : undefined}
 *   maxFiles={5}
 * />
 * ```
 */
export const FileUpload: React.FC<FileUploadProps> = ({
  label = 'Comprobantes',
  restRegister,
  watch,
  handleChange,
  previewImages = [],
  onRemoveImage,
  error,
  isDark = false,
  accept = '.png,.jpg,.jpeg,.webp,.pdf',
  maxSizeText = 'max. 5MB por archivo',
  showPreview = true,
  className = '',
  maxSizeMB = 5,
  disabled = false,
  name = '',
  maxFiles = 5,
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const { updateFormData, completedSteps, markStepAsCompleted } = useStepperStore();

  const currentFiles = watch ? watch(name) : null;
  const filesArray = Array.isArray(currentFiles)
    ? currentFiles
    : currentFiles
      ? Array.from(currentFiles as FileList)
      : [];

  const validateFile = (file: File): string | null => {
    const maxSizeBytes = maxSizeMB * 1024 * 1024;

    if (file.size > maxSizeBytes) {
      return `El archivo es demasiado grande. Tamaño máximo: ${maxSizeMB}MB`;
    }

    const acceptedTypes = accept.split(',').map((type) => type.trim());
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();

    if (!acceptedTypes.includes(fileExtension)) {
      return `Tipo de archivo no permitido. Formatos aceptados: ${accept}`;
    }

    return null;
  };

  const handleFileChangeInternal = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files || event.target.files.length === 0) return;

    // Validación de archivos
    for (const file of Array.from(event.target.files)) {
      const errorMsg = validateFile(file);
      if (errorMsg) {
        setValidationError(errorMsg);
        event.target.value = '';
        return;
      }
    }

    setValidationError(null);

    // Llama al handleChange del padre
    if (handleChange) handleChange(event);
    const files = Array.from(event.target.files || []);
    updateFormData(2, { proof_of_payment: files });

    if (files.length > 0 && !completedSteps[2]) {
      markStepAsCompleted(2);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (disabled) return;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      const totalFiles = filesArray.length + droppedFiles.length;

      if (totalFiles > maxFiles) {
        setValidationError(`Máximo ${maxFiles} archivos permitidos`);
        return;
      }

      for (const file of droppedFiles) {
        const errorMsg = validateFile(file);
        if (errorMsg) {
          setValidationError(errorMsg);
          return;
        }
      }

      setValidationError(null);

      const dataTransfer = new DataTransfer();
      droppedFiles.forEach((file) => dataTransfer.items.add(file));

      const syntheticEvent = {
        target: { files: dataTransfer.files },
        currentTarget: { files: dataTransfer.files },
      } as React.ChangeEvent<HTMLInputElement>;

      if (handleChange) {
        handleChange(syntheticEvent);
      }
    }
  };

  const handleFileRemove = (index: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (onRemoveImage) {
      onRemoveImage(index); // esto ya actualiza los archivos en el padre/store
    }

    // Verificar si quedan previews
    const remainingPreviews = previewImages.filter((_, i) => i !== index);
    if (remainingPreviews.length === 0) {
      updateFormData(2, { proof_of_payment: [] });
    }
  };

  const canAddMore = previewImages.length < maxFiles;

  return (
    <div className={`file-upload flex h-[126px] items-start gap-3 ${className}`}>
      <div className="flex h-full w-full gap-2 scrollbar-hide max-sm:overflow-x-auto sm:flex-wrap">
        {canAddMore && (
          <div
            className={`group relative flex h-full flex-shrink-0 flex-col items-center justify-center overflow-hidden rounded-2xl border-[1px] border-dashed px-2 py-2 dark:bg-custom-grayD-800 sm:flex-1 sm:gap-2 ${
              previewImages.length === 0 ? 'w-full' : 'max-sm:min-w-[217px] max-sm:flex-1'
            } ${
              dragActive
                ? 'border-custom-blue dark:border-darkText'
                : error || validationError
                  ? 'border-errorColor'
                  : 'border-inputLightDisabled dark:border-disabledDarkText'
            } text-center transition-colors hover:border-inputLight dark:border-transparent dark:text-lightText dark:hover:border-darkText`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              id={name}
              onChange={handleFileChangeInternal}
              accept={accept}
              disabled={disabled}
              multiple
              {...restRegister}
              className={`absolute inset-0 h-full w-full ${
                disabled ? 'cursor-not-allowed' : 'cursor-pointer'
              } z-10 opacity-0`}
            />
            <div className="relative flex size-10 items-center justify-center rounded-md border border-disabledButtonsLigth p-[10px] font-textFont text-lg text-darkText group-hover:border-buttonsLigth dark:border-disabledButtonsDark dark:bg-transparent dark:text-darkText group-hover:dark:border-darkText">
              <CloudUpload className="pointer-events-none size-5 text-custom-blue dark:text-darkText" />
            </div>

            <p className="text-xs text-custom-grayD group-hover:text-inputLightDisabled dark:text-disabledDarkText group-hover:dark:text-darkText sm:px-4">
              <strong className="text-custom-blue dark:text-white">Haga clic para cargar</strong> o arrastre y suelte{' '}
              {accept.toUpperCase()} ({maxSizeText})
              <br />
              <span className="mt-1 text-xs">
                {previewImages.length === 0
                  ? 'Ningún archivo cargado'
                  : `${previewImages.length} de ${maxFiles} archivos cargados`}
              </span>
            </p>

            {(error || validationError) && <p className="mt-1 text-xs text-errorColor">{error || validationError}</p>}
          </div>
        )}

        {showPreview &&
          previewImages.length > 0 &&
          previewImages.map((preview, index) => (
            <div
              key={index}
              className="group relative flex h-full w-[80px] flex-shrink-0 flex-col items-center overflow-hidden rounded-xl bg-custom-grayD-200 sm:w-[90px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={preview}
                alt={`Vista previa ${index + 1}`}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 transition-all" />
              <p
                className="absolute bottom-0 w-full truncate bg-custom-grayD-200 p-1 text-[10px] dark:bg-custom-whiteD-500 dark:text-lightText"
                title={filesArray[index]?.name}
              >
                {filesArray[index]?.name || `Imagen ${index + 1}`}
              </p>
              <button
                type="button"
                onClick={handleFileRemove(index)}
                className="absolute right-1 top-1 z-10 rounded-full border border-white bg-errorColor p-1.5 text-white transition-colors hover:bg-red-700"
                aria-label={`Eliminar archivo ${index + 1}`}
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
          ))}
      </div>

      {!canAddMore && (
        <p className="text-center text-xs text-custom-grayD dark:text-disabledDarkText">
          Has alcanzado el límite de {maxFiles} archivos
        </p>
      )}
    </div>
  );
};

export default FileUpload;
