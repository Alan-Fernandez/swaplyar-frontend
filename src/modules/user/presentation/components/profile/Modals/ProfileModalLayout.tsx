'use client';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { Dialog, DialogContent } from '@mui/material';
import { ChevronLeft } from 'lucide-react';
import { ReactNode } from 'react';
import ButtonBack from '@/src/modules/shared/presentation/components/ui/ButtonBack';
import { Button } from '@/src/modules/shared/presentation/components/ui/Button';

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
  customMaxWidth?: number | string;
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
  customMaxWidth,
}: ProfileModalLayoutProps) => {
  const { isDark } = useDarkTheme();

  return (
    <Dialog
      open={show}
      maxWidth={false}
      onClose={() => setShow(false)}
      PaperProps={{
        sx: {
          borderRadius: '16px',
          backgroundColor: isDark ? '#323232' : '#fffffb',
          color: isDark ? '#fff' : '#000',
          maxWidth: customMaxWidth || 660,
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
                className="!absolute left-0 top-0 flex h-[38px]"
              />
            )}
            <h2 className="w-full text-center font-textFont text-2xl font-semibold text-custom-blue dark:text-custom-whiteD xs-phone:text-4xl">
              {title}
            </h2>
          </div>

          <div className="w-full">
            {/* Content */}
            {children}

            {/* Footer - Save Button */}
            {onSave && (
              <div className="flex w-full justify-center gap-4 pt-5">
                <Button
                  variant="action"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onSave) onSave();
                  }}
                  disabled={buttonDisabled || loading}
                  loading={loading}
                  className="min-w-[194px]"
                >
                  {saveButtonLabel}
                </Button>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProfileModalLayout;
