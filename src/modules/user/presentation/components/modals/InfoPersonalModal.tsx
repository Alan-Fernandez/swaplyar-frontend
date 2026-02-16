'use client';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useProfileStore } from '@/src/modules/user/application/stores/useProfileStore';
import { Trash2 } from 'lucide-react';
import { useSession } from 'next-auth/react';
import CustomInput from '@/src/modules/shared/presentation/components/ui/Input/CustomInput';
import ProfileModalLayout from '../profile/Modals/ProfileModalLayout';

type InfoPersonalModalProps = {
  show: boolean;
  setShow: (show: boolean) => void;
};

type FormData = {
  alias: string;
  country: string;
  department: string;
};

const InfoPersonalModal = ({ show, setShow }: InfoPersonalModalProps) => {
  const { data: session, update } = useSession();
  const token = session?.accessToken;
  const { updateNickname, userProfile } = useProfileStore();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<FormData>({ mode: 'onChange' });

  useEffect(() => {
    setValue('alias', userProfile?.nickName || '');
  }, [setValue, userProfile?.nickName]);

  const onSubmit = async (data: FormData) => {
    try {
      if (!token) throw new Error('No access token available');
      setLoading(true);

      if (data.alias) {
        // Update profile via store
        await updateNickname(token, data.alias);

        // Update session
        if (session?.user) {
          await update({
            user: {
              ...session.user,
              profile: {
                ...session.user.profile,
                nickName: data.alias,
              },
            },
          });
        }
      }
    } catch (err) {
      console.error('Error al actualizar perfil:', err);
    } finally {
      setLoading(false);
      setShow(false);
    }
  };

  const currentAlias = watch('alias');
  const initialAlias = userProfile?.nickName || '';
  const hasChanges = currentAlias !== initialAlias;
  const saveLabel = hasChanges ? 'Guardar Cambios' : 'Guardar';

  return (
    <ProfileModalLayout
      show={show}
      setShow={setShow}
      title="Editar Apodo"
      onSave={handleSubmit(onSubmit)}
      loading={loading}
      saveButtonLabel={saveLabel}
      buttonDisabled={!hasChanges}
      customMaxWidth="660px"
    >
      <div className="flex flex-col gap-4 text-start font-textFont">
        <span>Decinos cómo te gusta que te llamen</span>
        <span className="font-light italic">
          Usaremos este apodo cada vez que te hablemos por mensajes o notificaciones.
        </span>
        <form onSubmit={handleSubmit(onSubmit)} className="relative w-full">
          <CustomInput
            label="Apodo"
            name="alias"
            register={register}
            error={errors.alias?.message}
            type="text"
            placeholder="Apodo"
            value={watch('alias')}
            classNameInput="font-textFont pr-10"
            autoComplete="nickname"
          />
          {watch('alias') && (
            <button
              type="button"
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white bg-errorColor p-1.5 text-white transition-colors hover:bg-red-700"
              aria-label="Eliminar apodo"
              onClick={() => setValue('alias', '')}
            >
              <Trash2 className="size-3.5" />
            </button>
          )}
        </form>
        {errors.alias && <p className="text-sm text-red-500">{errors.alias.message}</p>}
      </div>
    </ProfileModalLayout>
  );
};

export default InfoPersonalModal;
