'use client';

import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useSession } from 'next-auth/react';
import CustomInput from '@/src/modules/shared/presentation/components/ui/Input/CustomInput';
import AddSocialNetwork from '../ui/AddSocialNetwork';
import { useProfileStore, PlataformSocial } from '@/src/modules/user/application/stores/useProfileStore';
import ProfileModalLayout from './ProfileModalLayout';
import {
  IconInstagram,
  IconFacebook,
  IconTwitterX,
  IconLinkedin,
} from '@/src/modules/shared/presentation/components/icons/IconsRed';

type SocialMediaModalProps = {
  show: boolean;
  setShow: (show: boolean) => void;
};

type SocialOption = {
  value: string;
  label: string;
  image: React.ReactNode;
};

// Helper para obtener el icono según el tipo de red social
const getSocialIcon = (type: string) => {
  switch (type) {
    case 'facebook':
      return <IconFacebook className="h-7 w-7" />;
    case 'instagram':
      return <IconInstagram className="h-7 w-7" />;
    case 'twitterX':
      return <IconTwitterX className="h-7 w-7" />;
    case 'Linkedin':
      return <IconLinkedin className="h-7 w-7" />;
    default:
      return null;
  }
};

const RedesSocialesModal = ({ show, setShow }: SocialMediaModalProps) => {
  const { data: session } = useSession();
  const token = session?.accessToken;
  const { socialAccounts, addSocial, removeSocial } = useProfileStore();
  const [loading, setLoading] = useState(false);

  const [selectedRed, setSelectedRed] = useState<SocialOption | null>(null);
  const [username, setUsername] = useState('');

  const isFormValid = selectedRed && username.trim() !== '';

  const handleSave = async () => {
    if (!isFormValid || !token) return;

    try {
      setLoading(true);
      await addSocial(token, {
        id: Date.now().toString(),
        type: selectedRed.value as PlataformSocial,
        username,
      });

      // Limpiar el formulario
      setSelectedRed(null);
      setUsername('');

      // Cerrar modal después de agregar
      /* setShow(false); */
    } catch (err) {
      console.error('Error al agregar red social:', err);
    } finally {
      setLoading(false);
      setShow(false);
    }
  };

  const handleRemoveSocial = async (id: string) => {
    if (!token) return;

    try {
      setLoading(true);
      await removeSocial(token, id);
    } catch (err) {
      console.error('Error al remover red social:', err);
    } finally {
      setLoading(false);
      setShow(false);
    }
  };

  return (
    <ProfileModalLayout
      show={show}
      setShow={setShow}
      title="Agrega tus redes sociales"
      onSave={handleSave}
      loading={loading}
      buttonDisabled={!isFormValid}
      saveButtonLabel="Guardar"
    >
      <div className="mb-6 mt-4 w-full space-y-5">
        {/* Formulario para agregar red social */}
        <div className="space-y-3">
          <div className="flex flex-col gap-3 text-start font-textFont">
            <span>
              Conecta tus redes sociales para enviarte promociones, alertas y beneficios exclusivos por mensaje directo.
            </span>
            <span className="font-light italic">
              Usaremos esta cuenta cada vez que te hablemos por mensajes o notificaciones.
            </span>
          </div>

          <AddSocialNetwork
            selectedRed={selectedRed}
            onSelectRed={setSelectedRed}
            username={username}
            onUsernameChange={setUsername}
          />
        </div>

        {/* Redes sociales conectadas */}
        {socialAccounts.length > 0 && (
          <div className="space-y-3">
            <span className="mb-2 block text-start font-textFont">Redes Sociales Conectadas</span>
            <div className="flex flex-col gap-2">
              {socialAccounts.map((account) => (
                <div key={account.id} className="relative w-full">
                  <CustomInput
                    label={account.type.charAt(0).toUpperCase() + account.type.slice(1)}
                    value={account.username}
                    readOnly
                    name={`social-${account.id}`}
                    classNameInput="pl-2"
                  >
                    {getSocialIcon(account.type)}
                  </CustomInput>
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white bg-red-500 p-1.5 text-white transition-colors hover:bg-red-700"
                    onClick={() => handleRemoveSocial(account.id)}
                    disabled={loading}
                    aria-label={`Eliminar ${account.type}`}
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ProfileModalLayout>
  );
};

export default RedesSocialesModal;
