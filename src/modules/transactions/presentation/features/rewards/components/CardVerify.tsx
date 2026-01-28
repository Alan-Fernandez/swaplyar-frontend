import React, { useState } from 'react';
import { ButtonCustom } from '@/src/modules/shared/presentation/components/ui/ButtonCustom';

const CardVerify = ({
  text,
  onFileChange,
  imgDoc,
}: {
  text: string;
  onFileChange: (file: File | null) => void;
  imgDoc: object | null;
}) => {
  const [file, setFile] = useState<File | null>(null);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files ? e.target.files[0] : null;
    setFile(selectedFile);
    onFileChange(selectedFile);
  };
  return (
    <form className="inline-block p-2 text-center">
      <h2 className="w-auto text-[18px] font-normal">{text}</h2>

      <div className="flex w-auto flex-col rounded-[16px] border-2 border-[#90B0FE] bg-[#FFFFF8] p-[20px] dark:border-[#969696] dark:bg-[#969696]">
        <p className="text-[10px] text-[#012A8E] dark:text-[#252526]">arrastra el archivo aquí o</p>
        <div className="box-border rounded-[40px] border-[2px] border-transparent p-[2px] hover:border-2 hover:border-buttonsLigth dark:bg-[#AFAFAF] dark:hover:border-[#E1E1E1]">
          <ButtonCustom
            verifiedStatus=""
            className="rounded-3sm flex h-[34px] w-[124px] cursor-pointer justify-center rounded-[40px] bg-buttonsLigth font-titleFont font-semibold text-white dark:bg-darkText dark:text-[#252526]"
            title="Subir"
            onClick={() => document.getElementById(`${text}-file-input`)?.click()}
          />
          <input
            type="file"
            id={`${text}-file-input`}
            className="hidden"
            accept="image/png, image/jpg, image/jpeg, application/pdf"
            onChange={handleFileChange}
          />
        </div>
        <p className="text-[8px] text-[#012A8E] dark:text-[#252526]">formatos de archivo: PNG, JPG, PDF</p>
        {imgDoc && <p className="text-[12px] text-green-600">imagen subida con éxito</p>}
      </div>
    </form>
  );
};

export default CardVerify;
