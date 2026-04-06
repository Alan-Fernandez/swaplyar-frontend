import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { useSystemStore } from '@/src/modules/transactions/application/stores/useSystemStore';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { System } from '@/src/modules/shared/domain/types/data';

interface SystemSelectProps {
  systems: System[];
  selectedSystem: System | null;
  onSystemSelect: (system: System) => void;
  inputId: string;
  isSending: boolean;
  showOptions: boolean;
  toggleSelect: () => void;
}

export default function SystemSelect({ systems, selectedSystem, onSystemSelect, isSending }: SystemSelectProps) {
  const { isDark } = useDarkTheme();
  const [showOptionsInternal, setShowOptionsInternal] = useState(false);

  const { selectedSendingSystem, selectedReceivingSystem, activeSelect, setActiveSelect } = useSystemStore();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleClick = () => {
    if (activeSelect === (isSending ? 'send' : 'receive')) {
      setShowOptionsInternal((prev) => !prev);
    } else {
      setActiveSelect(isSending ? 'send' : 'receive');
      setShowOptionsInternal(true);
    }
  };

  useEffect(() => {
    if (activeSelect !== (isSending ? 'send' : 'receive')) {
      setShowOptionsInternal(false);
    }
  }, [activeSelect, isSending]);

  // Detect clicks outside the dropdown to close it
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowOptionsInternal(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleOptionClick = (system: System) => {
    onSystemSelect(system);
    setShowOptionsInternal(false);
    setActiveSelect(null);
  };

  const selectedLogo = selectedSystem ? (isDark ? selectedSystem.logoDark : selectedSystem.logo) : '';

  const updatedSystems = systems.map((system) => ({
    ...system,
    isDisabled: system.id === selectedSendingSystem?.id || system.id === selectedReceivingSystem?.id,
  }));

  return (
    <div className="relative h-full w-full" ref={dropdownRef}>
      {showOptionsInternal && (
        <div className="fixed inset-0 z-[400] bg-black/40 sm:hidden" onClick={() => setShowOptionsInternal(false)} />
      )}
      <button
        className={`system-input-select flex h-full w-full items-center justify-end max-sm:h-[70px] sm:max-h-[80px] sm:justify-between md:max-h-[100px] ${isSending ? 'animation-system-send' : 'animation-system-receive'} ${isDark ? 'dark' : ''}`}
        onClick={handleClick}
      >
        {selectedSystem ? (
          <div className="flex max-h-[70px] justify-start max-sm:w-[80%] sm:max-h-[80px] sm:w-full sm:justify-center md:max-h-[100px]">
            {selectedLogo ? (
              <Image
                src={selectedLogo}
                alt={selectedSystem.name}
                width={190}
                height={70}
                className="h-[50px] w-[150px] object-contain sm:h-[70px] sm:w-[190px]"
              />
            ) : (
              <span className="flex h-[50px] w-[150px] items-center justify-center text-center text-sm font-medium sm:h-[70px] sm:w-[190px]">
                {selectedSystem.name}
              </span>
            )}
          </div>
        ) : null}
        <div className="sm:pr-4">
          <FontAwesomeIcon icon={faChevronDown} className="h-4 w-6 md:h-5 md:w-8" />
        </div>
      </button>
      {showOptionsInternal && (
        <ul
          className={`scrollable-list rounded-calculator absolute z-[500] max-h-80 w-full overflow-y-auto overflow-x-hidden rounded-2xl pl-2 max-sm:fixed max-sm:bottom-0 max-sm:left-0 max-sm:right-0 max-sm:mx-4 max-sm:h-[40vh] max-sm:w-[calc(100%-2rem)] max-sm:rounded-t-2xl sm:top-full sm:mt-1 ${isDark ? 'bg-custom-grayD-800' : 'bg-custom-whiteD'} `}
        >
          <li
            className={`sticky z-10 ${isDark ? 'bg-custom-grayD-800' : 'bg-custom-whiteD'} top-0 border-b border-inputLight py-2 text-center text-lg font-semibold min-[640px]:hidden`}
          >
            Seleccione Billetera
          </li>
          {updatedSystems.map((system) => (
            <li
              key={system.id}
              onClick={() => !system.isDisabled && handleOptionClick(system)}
              className={`scrollable-list my-2 flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full py-1 font-textFont ${system.isDisabled ? '!cursor-not-allowed opacity-50' : ''} ${isDark ? 'text-custom-grayD hover:bg-custom-grayD-700' : 'text-inputLight hover:bg-custom-whiteD-500'} ${
                selectedSystem?.id === system.id ? (isDark ? 'bg-custom-grayD-700' : 'bg-custom-whiteD-500') : ''
              } `}
            >
              {(isDark ? system.logoDark : system.logo) ? (
                <Image
                  src={isDark ? system.logoDark : system.logo}
                  alt={system.name}
                  width={200}
                  height={70}
                  className="h-[45px] w-[150px] object-contain sm:h-[45px] sm:w-[175px]"
                />
              ) : (
                <span className="text-sm font-medium">{system.name}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
