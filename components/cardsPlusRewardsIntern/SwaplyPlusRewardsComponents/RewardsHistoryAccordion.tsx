'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ChevronDown, ArrowLeft, ArrowRight } from 'lucide-react';
import Image from 'next/image';

type UserDiscount = {
  id: string;
  code: string;
  value: number;
  currencyCode: string;
  createdAt: string;
  usedAt?: string;
  isUsed: boolean;
};

interface Props {
  title?: string;
  history: UserDiscount[];
  registrationDate?: string;
  totalRewards?: number;
}

const ITEMS_PER_PAGE = 5;

const RewardsHistoryAccordion: React.FC<Props> = ({
  title = 'Historial de recompensas',
  history,
  registrationDate,
  totalRewards = 0,
}) => {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(1);

  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState('0px');
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    if (open && contentRef.current) {
      setHeight(`${contentRef.current.scrollHeight}px`);
      setOpacity(1);
    } else {
      setHeight('0px');
      setOpacity(0);
    }
  }, [open, history]);

  const totalPages = Math.ceil(history.length / ITEMS_PER_PAGE);

  const paginatedHistory = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    return history.slice(start, end);
  }, [history, page]);

  const goPrev = () => setPage((p) => Math.max(p - 1, 1));
  const goNext = () => setPage((p) => Math.min(p + 1, totalPages));

  return (
    <div className="w-full max-w-[1000px] overflow-hidden rounded-[16px] border border-gray-200 bg-white dark:border-[#333333] dark:bg-[#1F1F1F]">
      {/* HEADER */}
      <button
        onClick={() => setOpen(!open)}
        className={`flex w-full flex-col gap-3 text-left transition-all ${
          open
            ? 'rounded-t-[16px] border-b border-gray-300 bg-gray-100 px-4 py-3 dark:border-[#333333] dark:bg-[#2A2A2A]'
            : 'px-6 py-5'
        }`}
      >
        <div className="flex w-full items-center justify-between">
          <span
            className={`font-medium transition-all ${
              open ? 'text-[16px] text-[#6B7280] dark:text-[#B3B3B3]' : 'text-[18px] text-gray-600 dark:text-[#E5E5E5]'
            }`}
          >
            {title}
          </span>

          <ChevronDown
            className={`h-5 w-5 text-gray-500 transition-transform duration-300 dark:text-[#B3B3B3] ${
              open ? 'rotate-180' : ''
            }`}
          />
        </div>

        {!open && (
          <div className="mt-2 flex flex-col gap-10 sm:flex-row">
            <div className="flex flex-col">
              <span className="text-[12px] text-gray-400 dark:text-[#9CA3AF]">Fecha de inscripción</span>
              <span className="text-[12px] text-[#262626] dark:text-[#E5E5E5]">
                {registrationDate ? new Date(registrationDate).toLocaleDateString() : '-'}
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-[12px] text-gray-400 dark:text-[#9CA3AF]">Recompensas que has obtenido</span>
              <span className="text-[12px] text-[#262626] dark:text-[#E5E5E5]">{totalRewards}</span>
            </div>
          </div>
        )}
      </button>

      {/* CONTENIDO */}
      <div
        style={{ maxHeight: height, opacity }}
        className="overflow-hidden border-t border-gray-200 transition-all duration-300 ease-in dark:border-[#333333]"
      >
        <div ref={contentRef}>
          {history.length === 0 ? (
<div    className="bg-custom-whiteD-500 p-4 text-center text-gray-600 dark:bg-custom-grayD-800 dark:text-white w-full
      h-[331px] justify-center flex items-center shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
  <div className="justify-center flex items-center gap-[4px]">
    <i className="justify-center flex items-center rounded-full bg-gray-200 dark:bg-[#3a3a3a] w-[80px] h-[80px]">

      {/*SVG LIGHT */}
      <div className="dark:hidden">
        <svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="40" cy="40" r="40" fill="#F5F5F5"/>
<path d="M51.5 9L52.7154 12.2846L56 13.5L52.7154 14.7154L51.5 18L50.2846 14.7154L47 13.5L50.2846 12.2846L51.5 9Z" fill="#E0E0E0"/>
<path d="M59 16L59.8103 18.1897L62 19L59.8103 19.8103L59 22L58.1897 19.8103L56 19L58.1897 18.1897L59 16Z" fill="#E0E0E0"/>
<path d="M39.5 30.835V59.0016M20 33.0016C20 32.427 20.2283 31.8759 20.6346 31.4696C21.0409 31.0632 21.592 30.835 22.1667 30.835H56.8333C57.408 30.835 57.9591 31.0632 58.3654 31.4696C58.7717 31.8759 59 32.427 59 33.0016V37.335C59 37.9096 58.7717 38.4607 58.3654 38.867C57.9591 39.2734 57.408 39.5016 56.8333 39.5016H22.1667C21.592 39.5016 21.0409 39.2734 20.6346 38.867C20.2283 38.4607 20 37.9096 20 37.335V33.0016Z" stroke="url(#paint0_linear_20785_17844)" stroke-width="3.46667" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M54.6666 39.5009V54.6676C54.6666 55.8169 54.21 56.9191 53.3974 57.7317C52.5847 58.5444 51.4825 59.0009 50.3333 59.0009H28.6666C27.5173 59.0009 26.4151 58.5444 25.6025 57.7317C24.7898 56.9191 24.3333 55.8169 24.3333 54.6676V39.5009M29.7499 30.8343C28.3133 30.8343 26.9356 30.2636 25.9198 29.2478C24.9039 28.232 24.3333 26.8542 24.3333 25.4176C24.3333 23.981 24.9039 22.6033 25.9198 21.5875C26.9356 20.5716 28.3133 20.0009 29.7499 20.0009C31.8401 19.9645 33.8883 20.9787 35.6275 22.9111C37.3667 24.8436 38.7162 27.6047 39.4999 30.8343C40.2837 27.6047 41.6331 24.8436 43.3723 22.9111C45.1115 20.9787 47.1598 19.9645 49.2499 20.0009C50.6865 20.0009 52.0643 20.5716 53.0801 21.5875C54.0959 22.6033 54.6666 23.981 54.6666 25.4176C54.6666 26.8542 54.0959 28.232 53.0801 29.2478C52.0643 30.2636 50.6865 30.8343 49.2499 30.8343" stroke="url(#paint1_linear_20785_17844)" stroke-width="3.46667" stroke-linecap="round" stroke-linejoin="round"/>
<defs>
<linearGradient id="paint0_linear_20785_17844" x1="39.5" y1="30.835" x2="39.5" y2="59.0016" gradientUnits="userSpaceOnUse">
<stop stop-color="#CECECE"/>
<stop offset="1" stop-color="#707070"/>
</linearGradient>
<linearGradient id="paint1_linear_20785_17844" x1="39.4999" y1="20" x2="39.4999" y2="59.0009" gradientUnits="userSpaceOnUse">
<stop stop-color="#CECECE"/>
<stop offset="1" stop-color="#707070"/>
</linearGradient>
</defs>
        </svg>
        </svg>
      </div>

      {/* SVG DARK */}
      <div className="hidden dark:block">
        <svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"> 
<circle cx="40" cy="40" r="40" fill="#646464"/>
<path d="M51.5 9L52.7154 12.2846L56 13.5L52.7154 14.7154L51.5 18L50.2846 14.7154L47 13.5L50.2846 12.2846L51.5 9Z" fill="#323232"/>
<path d="M59 16L59.8103 18.1897L62 19L59.8103 19.8103L59 22L58.1897 19.8103L56 19L58.1897 18.1897L59 16Z" fill="#323232"/>
<path d="M41.25 31.3359V59.5026M21.75 33.5026C21.75 32.928 21.9783 32.3769 22.3846 31.9705C22.7909 31.5642 23.342 31.3359 23.9167 31.3359H58.5833C59.158 31.3359 59.7091 31.5642 60.1154 31.9705C60.5217 32.3769 60.75 32.928 60.75 33.5026V37.8359C60.75 38.4106 60.5217 38.9617 60.1154 39.368C59.7091 39.7743 59.158 40.0026 58.5833 40.0026H23.9167C23.342 40.0026 22.7909 39.7743 22.3846 39.368C21.9783 38.9617 21.75 38.4106 21.75 37.8359V33.5026Z" stroke="url(#paint0_linear_20788_17856)" stroke-width="3.46667" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M56.4166 40.0009V55.1676C56.4166 56.3169 55.96 57.4191 55.1474 58.2317C54.3347 59.0444 53.2325 59.5009 52.0833 59.5009H30.4166C29.2673 59.5009 28.1651 59.0444 27.3525 58.2317C26.5398 57.4191 26.0833 56.3169 26.0833 55.1676V40.0009M31.4999 31.3343C30.0633 31.3343 28.6856 30.7636 27.6698 29.7478C26.6539 28.732 26.0833 27.3542 26.0833 25.9176C26.0833 24.481 26.6539 23.1033 27.6698 22.0875C28.6856 21.0716 30.0633 20.5009 31.4999 20.5009C33.5901 20.4645 35.6383 21.4787 37.3775 23.4111C39.1167 25.3436 40.4662 28.1047 41.2499 31.3343C42.0337 28.1047 43.3831 25.3436 45.1223 23.4111C46.8615 21.4787 48.9098 20.4645 50.9999 20.5009C52.4365 20.5009 53.8143 21.0716 54.8301 22.0875C55.8459 23.1033 56.4166 24.481 56.4166 25.9176C56.4166 27.3542 55.8459 28.732 54.8301 29.7478C53.8143 30.7636 52.4365 31.3343 50.9999 31.3343" stroke="url(#paint1_linear_20788_17856)" stroke-width="3.46667" stroke-linecap="round" stroke-linejoin="round"/>
<defs>
<linearGradient id="paint0_linear_20788_17856" x1="41.25" y1="31.3359" x2="41.25" y2="59.5026" gradientUnits="userSpaceOnUse">
<stop stop-color="#CECECE"/>
<stop offset="1" stop-color="#6A6A6A"/>
</linearGradient>
<linearGradient id="paint1_linear_20788_17856" x1="41.2499" y1="20.5" x2="41.2499" y2="59.5009" gradientUnits="userSpaceOnUse">
<stop stop-color="#CECECE"/>
<stop offset="1" stop-color="#6A6A6A"/>
</linearGradient>
</defs>
          </svg>
        </svg>
      </div>

    </i>

    <p className="text-custom-grayD-500 text-[14px] font-normal font-inter leading-[16px] tracking-normal flex text-start">
      Todavía no canjeaste ningún beneficio.
    </p>
  </div>
</div>

          ) : (
            <>
              {/* ✅ MOBILE VERSION */}
              <div className="flex flex-col sm:hidden">
                {paginatedHistory.map((item) => (
                  <div
                    key={item.id}
                    className="border-t border-gray-200 px-4 py-3 dark:border-[#333333] dark:bg-[rgba(200,200,200,1)]"
                  >
                    <div className="text-xs text-gray-500">tipo de cupón</div>
                    <div className="mb-2 text-sm text-blue-700 dark:text-[#B614FF]">{item.code}</div>

                    <div className="text-xs text-gray-500">Monto</div>
                    <div className="mb-2 text-sm text-gray-800 dark:text-[#535862]">
                      {item.value} {item.currencyCode}
                    </div>

                    <div className="text-xs text-gray-500">Fecha de Emisión</div>
                    <div className="mb-2 text-sm text-gray-800 dark:text-[#535862]">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </div>

                    <div className="text-xs text-gray-500">Fecha de uso</div>
                    <div className="text-sm text-gray-800 dark:text-[#535862]">
                      {item.usedAt ? new Date(item.usedAt).toLocaleDateString() : '-'}
                    </div>
                  </div>
                ))}
              </div>

              {/* ✅ DESKTOP TABLE */}
              <div className="hidden overflow-x-auto sm:block">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-gray-200 dark:border-[#333333] dark:bg-[#969696] dark:text-[#EBE7E0]">
                    <tr>
                      <th className="px-6 py-3 font-medium">Tipo de Cupón</th>
                      <th className="px-6 py-3 font-medium">Monto</th>
                      <th className="px-6 py-3 font-medium">Fecha de Emisión</th>
                      <th className="px-6 py-3 font-medium">Fecha de uso</th>
                    </tr>
                  </thead>

                  <tbody>
                    {paginatedHistory.map((item) => (
                      <tr
                        key={item.id}
                        className="border-b border-t border-[rgba(233,234,235,1)] dark:border-[rgba(233,234,235,1)] dark:bg-[rgba(200,200,200,1)]"
                      >
                        <td className="px-6 py-4 font-medium text-blue-700 dark:text-[#B614FF]">{item.code}</td>
                        <td className="px-6 py-4 text-gray-800 dark:text-[#535862]">
                          {item.value} {item.currencyCode}
                        </td>
                        <td className="px-6 py-4 text-gray-800 dark:text-[#535862]">
                          {new Date(item.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-gray-800 dark:text-[#535862]">
                          {item.usedAt ? new Date(item.usedAt).toLocaleDateString() : '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* ✅ PAGINACIÓN MOBILE */}
              {totalPages > 1 && (
                <div className="mt-4 flex justify-center sm:hidden">
                  <div className="flex h-[54px] w-full max-w-[310px] items-center justify-between rounded-b-[16px] border-[rgba(233,234,235,1)] bg-[rgba(233,234,235,1)] px-6 dark:border-[#333333] dark:bg-transparent">
                    <button
                      onClick={goPrev}
                      disabled={page === 1}
                      className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-transparent bg-white disabled:opacity-40 dark:border-[#4A4A4A] dark:bg-[#3A3A3A]"
                    >
                      <ArrowLeft className="h-5 w-5 text-gray-800 dark:text-[#B3B3B3]" />
                    </button>

                    <button
                      onClick={goNext}
                      disabled={page === totalPages}
                      className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-transparent bg-white disabled:opacity-40 dark:border-[#4A4A4A] dark:bg-[#3A3A3A]"
                    >
                      <ArrowRight className="h-5 w-5 text-gray-800 dark:text-[#B3B3B3]" />
                    </button>
                  </div>
                </div>
              )}

              {/* ✅ PAGINACIÓN TABLET / DESKTOP */}
              {totalPages > 1 && (
                <div className="mt-4 hidden items-center justify-between px-6 py-4 sm:flex">
                  <button
                    onClick={goPrev}
                    disabled={page === 1}
                    className="flex h-[48px] w-[48px] items-center justify-center rounded-full border border-gray-200 dark:border-[#333333]"
                  >
                    <ArrowLeft />
                  </button>

                  <div className="flex gap-2">
                    {Array.from({ length: totalPages }).map((_, i) => {
                      const p = i + 1;
                      return (
                        <button
                          key={p}
                          onClick={() => setPage(p)}
                          className={`flex h-[40px] w-[40px] items-center justify-center rounded-full ${
                            page === p
                              ? 'bg-[rgba(233,234,235,1)] text-[rgba(37,37,38,1)]'
                              : 'text-gray-500 hover:bg-[rgba(240,240,240,1)] dark:hover:bg-[rgba(220,220,220,1)]'
                          }`}
                        >
                          {p}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={goNext}
                    disabled={page === totalPages}
                    className="flex h-[48px] w-[48px] items-center justify-center rounded-full border border-gray-200 dark:border-[#333333]"
                  >
                    <ArrowRight />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default RewardsHistoryAccordion;
