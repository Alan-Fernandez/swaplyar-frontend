// /components/reward-card/RewardCard.tsx

'use client';

import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

interface RewardCardProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  desriptionNode?: React.ReactNode;
  linkText: string;
  linkHref: string;
  className: string;
  customImageWidth?: number;
  customTextWidth?: {
    mobile: number;
    tablet: number;
    desktop: number;
  };
}

function RewardCard({
  imageSrc,
  imageAlt,
  title,
  description,
  desriptionNode,
  linkText,
  linkHref,
  className,
  customImageWidth,
  customTextWidth,
}: RewardCardProps) {
  const textWidthClasses = customTextWidth
    ? `w-[${customTextWidth.mobile}px] md:w-[${customTextWidth.tablet}px] lg:w-[${customTextWidth.desktop}px]`
    : '';
  return (
    <div
      className={clsx(
        'box-border flex h-full w-full transform flex-col items-center rounded md:justify-between lg2:flex-col',
        className,
      )}
    >
      <Image
        className="h-[276px] !w-auto flex-shrink-0 object-contain drop-shadow-light dark:drop-shadow-darkmode md:mb-0 lg:mb-0"
        src={imageSrc}
        alt={imageAlt}
        width={350}
        height={276}
        style={{ width: customImageWidth ? `${customImageWidth}px` : '303px' }}
      />
      <div className="mt-4 flex w-full flex-col gap-3 text-center md:ml-4 md:mt-0">
        <h3 className="font-titleFont text-3xl font-semibold text-atracita dark:text-marfil">{title}</h3>
        <p className={`font-textFont font-light text-atracita dark:text-marfil ${textWidthClasses}`}>
          {description}
          <Link
            href={linkHref}
            className="text-azul-m-500 transition duration-300 ease-in-out hover:text-azul-m-600 dark:text-azul-m-400 dark:hover:text-azul-m-300"
          >
            {linkText}
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RewardCard;
