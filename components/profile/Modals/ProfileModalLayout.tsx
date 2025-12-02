'use client';
import { useDarkTheme } from '@/components/ui/theme-Provider/themeProvider';
import { Dialog, DialogContent } from '@mui/material';
import { ChevronLeft } from 'lucide-react';
import { ReactNode } from 'react';
import ButtonAuth from '@/components/auth/AuthButton';
import ButtonBack from '@/components/ui/ButtonBack/ButtonBack';

type ProfileModalLayoutProps = {
  show: boolean;
  setShow: (show: boolean) => void;
  title: string;
  children: ReactNode;
  onSave?: () => Promise<void> | void;
  loading?: boolean;
  buttonDisabled?: boolean;
  showBackButton?: boolean;
  saveButtonLabel?: string;
  className?: string;
};

const ProfileModalLayout = ({
  show,
  setShow,
  title,
  children,
  onSave,
  loading = false,
  buttonDisabled = false,
  showBackButton = true,
  saveButtonLabel = 'Guardar',
  className = '',
}: ProfileModalLayoutProps) => {
  const { isDark } = useDarkTheme();

  return (
    <Dialog
      open={show}
      onClose={() => setShow(false)}
      PaperProps={{
        sx: {
          borderRadius: '16px',
          backgroundColor: isDark ? '#323232' : '#fffffb',
          color: isDark ? '#fff' : '#000',
          maxWidth: 556,
          minWidth: 358,
        },
      }}
    >
      <DialogContent className="!p-0">
        <div className={`flex flex-col items-center gap-8 p-3 text-center xs-phone:p-6 ${className}`}>
          {/* Header */}
          <div className="relative flex h-9 w-full items-center gap-3 xs-phone:h-12">
            {showBackButton && (
              <ButtonBack
                onClick={() => setShow(false)}
                isDark={isDark}
                className='!absolute top-0 left-0 flex h-[38px]'
              />
            )}
            <h2 className="w-full text-center font-textFont text-2xl font-semibold text-custom-blue dark:text-custom-whiteD xs-phone:text-4xl">
              {title}
            </h2>
          </div>

          <div className='w-full'>
            {/* Content */}
            {children}

            {/* Footer - Save Button */}
            {onSave && (
              <div className="flex justify-center gap-4 pt-5 w-full">
                <ButtonAuth
                  label={saveButtonLabel}
                  isDark={isDark}
                  onClick={onSave}
                  disabled={buttonDisabled || loading}
                  loading={loading}
                  className="min-w-[194px]"
                />
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProfileModalLayout;
