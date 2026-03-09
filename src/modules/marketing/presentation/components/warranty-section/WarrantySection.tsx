// /components/ui/warranty-section/WarrantySection.tsx

import Image from 'next/image';

interface GuaranteeSectionProps {
  title: string;
  text?: string;
  imageSrc: string;
  imageAlt: string;
  contentNode?: React.ReactNode;
}

const GuaranteeSection: React.FC<GuaranteeSectionProps> = ({ title, text, imageSrc, imageAlt, contentNode }) => {
  return (
    <>
      <div className="rs-wrapper-v4 hidden w-full max-w-[1204px] flex-row items-center justify-center space-y-6 text-atracita-800 dark:text-marfil-50 md:flex">
        <div className="container-text mr-8 flex h-[338px] w-[65%] flex-col justify-center">
          <h1 className="mb-2 text-pretty text-left font-titleFont text-[38px] font-normal leading-tight text-atracita-900 dark:text-marfil-50 lg:text-[38px]">{title}</h1>
          {contentNode ? contentNode : <p className="text-pretty font-textFont text-xl text-atracita-800 dark:text-marfil-100">{text}</p>}
        </div>
        <div className="h-auto flex-shrink-0">
          <Image
            className="hero-img h-[338px] w-auto drop-shadow-light dark:drop-shadow-darkmode"
            src={imageSrc}
            alt={imageAlt}
            width={750}
            height={750}
          />
        </div>
      </div>
      <div className="rs-wrapper-v4 flex w-full max-w-[1204px] flex-col items-center justify-center space-y-8 md:hidden">
        <h1 className="mb-2 text-pretty text-center font-titleFont text-[32px] font-normal leading-tight text-atracita-900 dark:text-marfil-50">{title}</h1>
        <Image
          className="hero-img h-[338px] w-auto drop-shadow-light dark:drop-shadow-darkmode"
          src={imageSrc}
          alt={imageAlt}
          width={750}
          height={750}
        />
        {contentNode ? contentNode : <p className="text-pretty font-textFont text-xl text-atracita-800 dark:text-marfil-100">{text}</p>}
      </div>
    </>
  );
};

export default GuaranteeSection;
