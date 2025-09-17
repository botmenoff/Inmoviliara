import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import style from "./ShowPiso.module.css";
import PisoInterface from '@/interfaces/Interface-Piso';
import { ImageCarrousel } from "../ImageCarrousel/ImageCarrousel";
import PrimaryButton from "../PrimaryButton/PrimaryButton";
import TelfoneIcon from "@/public/icons/llamar.png";
import ContactIcon from "@/public/icons/charla.png";
import DeleteIcon from "@/public/icons/borrar.png";
import VerIcon from "@/public/icons/ver.png"
import NoVerIcon from "@/public/icons/no ver.png"
import HeartIcon from "@/public/icons/me-gusta (1).png";
import HeartIconActive from "@/public/icons/me-gusta (2).png";
import userServices from "@/services/user.services";
import pisoServices from "@/services/piso.services";
import ActionIcon from "../ActionIcon/ActionIcon";
import UserData from "@/interfaces/UserData";
import { useSpinner } from '@/context/SpinnerContext';
import { useTranslation } from 'react-i18next';
import {getToken, removeToken} from '@/services/cookies.services'

interface Props {
  piso: PisoInterface;
  refreshPisos?: () => void;
}

export default function ShowPiso({ piso, refreshPisos }: Props) {
  const maxDescriptionLength = 500;
  const router = useRouter();
  const { showSpinner, hideSpinner } = useSpinner();
  const [token, setToken] = useState<string | undefined>(undefined);
  const [userData, setUserData] = useState<UserData | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const token = getToken();
      if (token) {
        fetchUserData(token);
        console.log(token == null);
      }
    }
  }, []);

  async function fetchUserData(token: string) {
    try {
      const response = await userServices.getUserDataFromToken(token);
      if (!response.error) {
        setUserData(response);
      } else {
        console.log("Error en la petición:", response.message);
      }
    } catch (error) {
      router.push('/');
      console.error("Error inesperado en la petición:", error);
      removeToken()
    }
  }

  useEffect(() => {
    const storedToken = getToken();
    setToken(storedToken);
  }, []);

  const imageUrls = piso.pisoMedias.map(media => media.url);
  const truncatedDescription = piso.description.length > maxDescriptionLength
    ? `${piso.description.substring(0, maxDescriptionLength)}...`
    : piso.description;

  async function goToPisoDetail(pisoId: string) {
    showSpinner();
    try {
      await router.push('/PisoDetail/' + pisoId);
    } finally {
      hideSpinner();
    }
  }

  return (
    <div className={style.pisoCard}>
      <div className={style.carrouselContainer}>
        <ImageCarrousel
          urls={imageUrls}
          showThumbnails={false}
          showFullscreenButton={false}
          showBullets={true}
          showPlayButton={false}
        />
      </div>
      <div className={style.textContainer} onClick={() => goToPisoDetail(piso._id)}>
        <p className={style.pisoTitle}><strong>{piso.name} / {piso.groupLocation.charAt(0).toUpperCase() + piso.groupLocation.slice(1)}</strong></p>
        <p className={style.pisoPrice}>
          {piso.price}€
          {piso.pisoMonatary === 'alquilar' ? ' /mes' : ''}
        </p>
        <p className={style.extraInfo}>{piso.numberOfBathrooms}hab {piso.squareMeters}m2</p>
        <p className={style.description}>{truncatedDescription}</p>
        <div className={style.buttonsContainer} onClick={(e) => e.stopPropagation()}>
          <div className={style.leftButtons}>
            <PrimaryButton text={t('page.showPiso.contactButton')} iconSrc={TelfoneIcon} />
            <PrimaryButton text={t('page.showPiso.telefonoButton')} iconSrc={ContactIcon} />
          </div>
          <div className={style.rightButtons}>
            {token == null ? null : (
              <>
                <ActionIcon
                  icon={HeartIconActive}
                  iconActive={HeartIcon}
                  alt={t('page.pisoDetail.favoritoTooltip')}
                  tooltip={t('page.pisoDetail.favoritoTooltip')}
                  width={40}
                  pisoId={piso._id}
                  requireAdmin={false}
                  refreshPisos={refreshPisos}
                  action={pisoServices.makePisoFavourite}
                  actionOnActive={pisoServices.deletePisoFavourite}
                  checkIconStatus={pisoServices.isPisoFavorite}
                />

                {userData?.isAdmin && (
                  <>
                    <ActionIcon
                      icon={DeleteIcon}
                      alt={t('page.pisoDetail.eliminarTooltip')}
                      tooltip={t('page.pisoDetail.eliminarTooltip')}
                      width={40}
                      pisoId={piso._id}
                      confirmMessage="¿Estás seguro de que deseas eliminar este piso?"
                      requireAdmin={true}
                      refreshPisos={refreshPisos}
                      action={pisoServices.deletePiso}
                      checkIconStatus={pisoServices.isPisoVisible}
                    />
                    <ActionIcon
                      icon={NoVerIcon}
                      iconActive={VerIcon}
                      alt={t('page.pisoDetail.esconderTooltip')}
                      tooltip={t('page.pisoDetail.esconderTooltip')}
                      width={40}
                      pisoId={piso._id}
                      requireAdmin={true}
                      refreshPisos={refreshPisos}
                      action={pisoServices.hiddePiso}
                      actionOnActive={pisoServices.hiddePiso}
                      checkIconStatus={pisoServices.isPisoVisible}
                    />
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
