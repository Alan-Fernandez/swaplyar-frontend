import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { accountDeletionService } from '../services/accountDeletion.service';

export const useAccountDeletion = () => {
  const { data: session } = useSession();
  const token = session?.user?.accessToken;

  const [step, setStep] = useState<'INITIAL' | 'OTP' | 'CLOSED'>('INITIAL');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRequestCode = async (reason: string, comments?: string) => {
    if (!token) return;
    setIsLoading(true);
    setError(null);
    try {
      await accountDeletionService.requestDeletion({ reason, comments }, token);
      setStep('OTP');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmCode = async (code: string) => {
    if (!token) return;
    setIsLoading(true);
    setError(null);
    try {
      await accountDeletionService.confirmDeletion({ code }, token);
      setStep('CLOSED'); // Éxito total
    } catch (err: any) {
      setError(err.message); // "Código incorrecto"
      throw err; // Relanzamos para que el modal sepa que falló
    } finally {
      setIsLoading(false);
    }
  };

  return {
    step,
    isLoading,
    error,
    handleRequestCode,
    handleConfirmCode,
  };
};
