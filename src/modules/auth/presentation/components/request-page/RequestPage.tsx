import auth from '@/src/modules/auth/auth';
import PlusRewardInitial from './PlusRewardsComponents.tsx/PlusRewardsInitial';
import TransactionCalculatorInternal from '@/src/modules/transactions/presentation/components/calculator/TransactionCalculatorInternal';
import { IDiscountsObject } from '@/src/modules/transactions/domain/discounts/discounts';
import { getDiscounts } from '@/src/modules/transactions/infrastructure/actions/discounts/discounts.action';
import { Suspense } from 'react';
import { AdminDiscountsResponse, UserStarsAndAmount } from '@/src/modules/transactions/domain/discounts/adminDiscounts';
import { star } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { getUserStarsAndAmount } from '@/src/modules/transactions/infrastructure/actions/discounts/userStarsAndAmount.action';

export default async function RequestPage() {
  const session = await auth();
  let discountsData: AdminDiscountsResponse = { data: [] };
  let starsData: UserStarsAndAmount = { data: { quantity: 0, stars: 0 } };
  let errors: string[] = [];

  if (!session || !session.accessToken) {
    errors.push('No se ha podido obtener el usuario.');
  } else {
    try {
      discountsData = await getDiscounts(session.accessToken);
      starsData = await getUserStarsAndAmount(session.accessToken);
    } catch (error) {
      const errorMessage = 'No se han podido obtener los descuentos del usuario';
      errors.push(errorMessage);
    }
  }

  return (
    <div className="mt-14 mx-auto mb-20 max-h-[1680px] w-full max-w-[1000px] !px-8 lg:!px-0 gap-[40px]">
      <h1 className="mb-10 font-titleFont text-[38px] font-semibold text-custom-grayD-900 dark:text-marfil">Nueva Solicitud</h1>
      <section className="flex flex-col gap-6 lg:flex-row">
        {/* // TODO: Se le deben pasar los errores (si existen) */}
        <TransactionCalculatorInternal discounts={discountsData} stars={starsData} errors={errors} />
        <Suspense
          fallback={
            <div className="flex h-[331px] w-full animate-pulse items-center justify-center rounded-2xl bg-gray-200 dark:bg-custom-grayD-700 lg:h-[623px]"></div>
          }
        >
          <PlusRewardInitial
            discounts={discountsData}
            // errors={errors}
            memberCode={session?.user.memberCode ?? ''}
            accessToken={session?.accessToken ?? ''}
          />
        </Suspense>
      </section>
    </div>
  );
}
