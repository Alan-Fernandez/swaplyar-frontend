'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/src/modules/shared/presentation/components/ui/Button';

export function VerifyButton() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleVerify = () => {
    setIsLoading(true);
    router.push('/es/auth/plus-rewards');
  };

  return (
    <Button
      variant="action"
      onClick={handleVerify}
      loading={isLoading}
      className="w-full max-w-[280px] rounded-3xl"
    >
      Verificar ahora
    </Button>
  );
}
