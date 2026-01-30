// /src/actions/auth/logout.ts

'use server';

import { signOut } from '@/src/modules/auth/auth';

export const logout = async () => {
  await signOut();
};
