'use client';

import Image from 'next/image';
import './shadow.css';
import clsx from 'clsx';

interface InfoBlockProps {
  title: string;
  imageSrc: string;
  imageAlt: string;
  content?: string;
  contentNode?: React.ReactNode;
  position?: boolean;
  customImageSpacing?: boolean;
  customImageWidth?: number;
  customImageAlign?: 'left' | 'center' | 'right';
  customContentWidth?: number;
  customGap?: number;
  customImageContainerWidth?: number;
  customContainerClassName?: string;
  customImageContainerClassName?: string;
}

export default function InfoBlock({
  title,
  imageSrc,
  imageAlt,
  content,
  contentNode,
  position = false,
  customImageSpacing = false,
  customImageWidth,
  customImageAlign = 'center',
  customContentWidth,
  customGap,
  customImageContainerWidth,
  customContainerClassName = '',
  customImageContainerClassName = '',
}: InfoBlockProps) {
  return (
    <div
      className={clsx(
        position ? 'flex-col sm:flex-row-reverse' : 'flex-col sm:flex-row',
        'flex max-w-6xl items-center justify-center',
        !customGap && 'gap-4 md:gap-2',
        customContainerClassName,
      )}
      style={customGap ? { gap: `${customGap}px` } : {}}
    >
      <div
        className={`info-image-container ${customImageContainerClassName} max-h-[342px] ${customImageSpacing ? 'mb-0' : 'mb-4 md:mb-0'} flex w-full justify-center ${customImageContainerWidth ? `min-w-[${customImageContainerWidth}px]` : 'max-w-[692px] justify-center sm:max-w-[403px]'} ${!customImageContainerWidth ? 'justify-center' : ''}`}
      >
        <div
          className={`relative ${customImageSpacing ? 'h-auto' : 'h-[400px] md:h-[350px]'} ${customImageContainerWidth ? `w-[${customImageContainerWidth}px]` : 'w-full'} ${customImageSpacing ? 'overflow-visible' : 'overflow-hidden'} flex items-center ${customImageAlign === 'left' ? 'justify-start' : customImageAlign === 'right' ? 'justify-end' : 'justify-center'}`}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={customImageWidth || (customImageSpacing ? 258 : 387)}
            height={customImageSpacing ? 350 : 350}
            className={`${customImageWidth ? `!w-[${customImageWidth}px] h-[350px]` : customImageSpacing ? 'h-[350px] w-[258px]' : 'h-full max-w-[692px]'} object-contain drop-shadow-light dark:drop-shadow-darkmode ${customImageSpacing ? '' : 'scale-90 md:scale-90'}`}
          />
        </div>
      </div>
      <div
        className={`info-content-container flex ${customContentWidth ? `max-w-[${customContentWidth}px] sm:max-w-[${customContentWidth}px] lg:max-w-[692px]` : customImageSpacing ? 'max-w-[742px]' : ''} flex-col gap-4`}
      >
        <h2 className="text-start font-titleFont text-[28px] font-normal text-atracita-900 dark:text-marfil-50">{title}</h2>
        <div className="info-content text-left text-base text-atracita-800 dark:text-marfil-100">
          {contentNode ? (
            contentNode
          ) : (
            <p
              className="font-textFont text-base font-light leading-relaxed text-atracita-800 dark:text-marfil-100"
              dangerouslySetInnerHTML={{ __html: content || '' }}
            ></p>
          )}
        </div>
      </div>
    </div>
  );
}
