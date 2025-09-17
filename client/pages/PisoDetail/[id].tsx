import { useRouter } from 'next/router';
import { useEffect, useMemo, useState } from 'react';
import style from './PisoDetail.module.css';
import pisoServices from '@/services/piso.services';
import Navbar from '@/components/Navbar/Navbar';
import PisoInterface from '../../interfaces/Interface-Piso';
import CompartirButton from '@/components/CompartirButton/CompartirButton';
import Image from 'next/image';
import ActionIcon from '@/components/ActionIcon/ActionIcon';
import { ImageCarrousel } from '@/components/ImageCarrousel/ImageCarrousel';
import ServiceBlokc from '@/components/CreatePisoComponents/ServiceBloks/ServiceBloks';
import ContactModal from '@/components/ContactModal/ContactModal';
import dynamic from "next/dynamic";
import AireIcon from "@/public/icons/aire-acondicionado.png";
import TvIcon from "@/public/icons/monitor-de-tv.png";
import LavadoraIcon from "@/public/icons/lavadora.png";
import CocinaIcon from "@/public/icons/cocina.png";
import CalefaccionIcon from "@/public/icons/calentador.png";
import PiscinaIcon from "@/public/icons/piscina.png";
import WifiIcon from "@/public/icons/wifi.png";
import GarajeIcon from "@/public/icons/garaje.png";
import TerrazaIcon from "@/public/icons/terraza.png";
import BalconIcon from "@/public/icons/balcon.png";
import JardinIcon from "@/public/icons/jardin.png";
import HeartIcon from "@/public/icons/me-gusta (1).png";
import HeartIconActive from "@/public/icons/me-gusta (2).png";
import DeleteIcon from "@/public/icons/borrar.png";
import VerIcon from "@/public/icons/ver.png"
import NoVerIcon from "@/public/icons/no ver.png"
import TerrenoIcon from "@/public/icons/terreno.png"
import PriceModal from "@/components/ChangePriceModal/ChangeModalPrice"
import { useTranslation } from 'react-i18next';
import { useSpinner } from '@/context/SpinnerContext';
import {getToken} from '@/services/cookies.services'

// Carga dinámica del componente sin SSR
const LocationAproximation = dynamic(() => import('@/components/LocationAproximation/LocationAproximation'), {
  ssr: false
});

export default function PisoDetail() {
  const router = useRouter();
  const { id } = router.query;
  const baseUrl = process.env.NEXT_PUBLIC_MIN_URL ?? '';
  const [piso, setPiso] = useState<PisoInterface | null>(null);
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showCarousel, setShowCarousel] = useState(false);
  const [showAllImages, setShowAllImages] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<"price" | "nameDescription">("price");
  const [pisoId, setPisoId] = useState('')
  const { t } = useTranslation();
  const { showSpinner, hideSpinner } = useSpinner();

  const visibleImages = useMemo(() => {
    if (!piso) return [];
    return showAllImages ? piso.pisoMedias : piso.pisoMedias.slice(0, 5);
  }, [piso, showAllImages]);

  useEffect(() => {
    const token = getToken();
    setIsLoggedIn(!!token);
  }, []);

  useEffect(() => {
    if (id) {
      setPisoId(id as string)
      const fetchPisoDetails = async () => {
        showSpinner()
        try {
          const response = await pisoServices.getPisoDetails(id as string);
          console.log(response);

          if (response.error) {
            setError('Error al obtener los detalles del piso');
          } else {
            setPiso(response.message);
            console.log(response.message);
          }
        } catch (err) {
          setError('Error al realizar la petición');
          console.error(err);
        } finally {
          hideSpinner()
        }
      };
      fetchPisoDetails();
    }
  }, [id]);

  // Función para recargar los pisos cuando se actualiza el estado de favoritos
  const refreshPisos = async () => {
    const fetchPisoDetails = async () => {
      showSpinner()
      try {
        const response = await pisoServices.getPisoDetails(id as string);
        console.log(response);

        if (response.error) {
          setError('Error al obtener los detalles del piso');
        } else {
          setPiso(response.message);
        }
      } catch (err) {
        setError('Error al realizar la petición');
        console.error(err);
      } finally {
        hideSpinner()
      }
    };
    fetchPisoDetails();
  };

  if (error) return <p>{error}</p>;

  const handleCloseCarousel = () => setShowCarousel(false);
  const showLocation = () => setVisible(true);
  const doNothing = () => { };
  function modalFunction(mode: "price" | "nameDescription") {
    if (showModal) {
      setModalMode(mode)
      setShowModal(false)
    } else {
      setModalMode(mode)
      setShowModal(true)
    }
  }

  const handleCloseModal = () => {
    setShowModal(false);
  }

  return (
    <main className={style.main}>
      <Navbar />
      {piso ? (
        <>
          <div className={style.upperSection}>
            <h1 onClick={() => modalFunction("nameDescription")}>{piso.name} {piso.price} € {piso.pisoMonatary === "alquilar" && "/mes"} | {piso.groupLocation.charAt(0).toUpperCase() + piso.groupLocation.slice(1)} </h1>
            <div className={style.upperButtons}>
              <CompartirButton width={30} />
              {isLoggedIn && (
                <>
                  <PriceModal isVisible={showModal} onClose={handleCloseModal} pisoId={pisoId} refreshPisos={refreshPisos} requireAdmin={true} mode={modalMode} />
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
                    goToHome={true}
                  />
                  <ActionIcon
                    icon={VerIcon}
                    iconActive={NoVerIcon}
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
            </div>
          </div>

          <div className={style.imageContainer} onClick={() => setShowCarousel(true)}>
            <div className={style.bigPhoto}>
              <Image
                src={baseUrl + piso.pisoMedias[0].url}
                alt="Foto principal"
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className={style.photoContainer}>
              {piso.pisoMedias.slice(1, 5).map((media, index) => (
                <div
                  key={index}
                  className={`${style.smallPhoto} ${index % 2 === 1 ? style.rightPhoto : ''}`}
                >
                  <Image
                    src={baseUrl + media.url}
                    alt={`Foto ${index + 2}`}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              ))}
            </div>
          </div>

          {showCarousel && (
            <ImageCarrousel
              urls={piso.pisoMedias.map(m => m.url)}
              fullscreen
              onClose={handleCloseCarousel}
              showFullscreenButton
              showPlayButton
              showThumbnails={false}
              showBullets
              showIndex
            />
          )}

          <div className={style.columns}>
            <div className={style.pisoInfoContainer}>
              <p className={style.locationText}>
                Piso en {piso.location?.city || 'Desconocida'} {piso.location?.state || 'Desconocido'} {piso.location?.county || 'Desconocido'}
                <span className={style.mapLink} onClick={showLocation}> {t('page.pisoDetail.mapaText')} </span>📍
              </p>
              <p className={style.priceText} onClick={() => modalFunction("price")}>
                {piso.price} € {piso.pisoMonatary === "alquilar" && "/mes"} | {piso.squareMeters}m² | {piso.numberOfRooms}hab.
              </p>
              {piso.location && piso.location.locationAproximation && (
                <LocationAproximation
                  coordinates={piso.location.locationAproximation}
                  visible={visible}
                  onClose={() => setVisible(false)}
                />
              )}
              <p><strong className={style.descriptionTitle}>{t('page.pisoDetail.title1')}</strong></p>
              <p className={style.descriptionText} onClick={() => modalFunction("nameDescription")}>{piso.description}</p>

              <p><strong className={style.descriptionTitle}>{t('page.pisoDetail.title2')}</strong></p>
              <div className={style.servicesGrid}>
                {piso.services.aireAcondicionado && <ServiceBlokc imageSrc={AireIcon} text={t('components.services.aire')} onClickChange={doNothing} noClick />}
                {piso.services.tv && <ServiceBlokc imageSrc={TvIcon} text={t('components.services.tv')} onClickChange={doNothing} noClick />}
                {piso.services.galeria && <ServiceBlokc imageSrc={LavadoraIcon} text={t('components.services.galeria')} onClickChange={doNothing} noClick />}
                {piso.services.cocina && <ServiceBlokc imageSrc={CocinaIcon} text={t('components.services.cocina')} onClickChange={doNothing} noClick />}
                {piso.services.calefaccion && <ServiceBlokc imageSrc={CalefaccionIcon} text={t('components.services.calefaccion')} onClickChange={doNothing} noClick />}
                {piso.services.piscina && <ServiceBlokc imageSrc={PiscinaIcon} text={t('components.services.piscina')} onClickChange={doNothing} noClick />}
                {piso.services.wifi && <ServiceBlokc imageSrc={WifiIcon} text={t('components.services.wifi')} onClickChange={doNothing} noClick />}
                {piso.services.garaje && <ServiceBlokc imageSrc={GarajeIcon} text={t('components.services.garaje')} onClickChange={doNothing} noClick />}
                {piso.services.terraza && <ServiceBlokc imageSrc={TerrazaIcon} text={t('components.services.terraza')} onClickChange={doNothing} noClick />}
                {piso.services.balcon && <ServiceBlokc imageSrc={BalconIcon} text={t('components.services.balcon')} onClickChange={doNothing} noClick />}
                {piso.services.jardin && <ServiceBlokc imageSrc={JardinIcon} text={t('components.services.jardin')} onClickChange={doNothing} noClick />}
                {piso.services.terreno && <ServiceBlokc imageSrc={TerrenoIcon} text={t('components.services.terreno')} onClickChange={doNothing} noClick />}
              </div>

              <div className={style.imageContainerInfo}>
                <p><strong className={style.descriptionTitle}>{t('page.pisoDetail.title3')}</strong></p>
                {visibleImages.map((url, index) => (
                  <div key={index} className={style.imageWrapperInfo}>
                    <Image
                      src={baseUrl + url.url}
                      alt={`Imagen ${index + 1}`}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                ))}
                {!showAllImages && piso.pisoMedias.length > 6 && (
                  <button
                    className={style.showMoreButton}
                    onClick={() => setShowAllImages(true)}
                  >
                    {t('page.pisoDetail.masImagenes')}
                  </button>
                )}
              </div>
            </div>
            <ContactModal />
          </div>
        </>
      ) : (
        <p>{t('page.pisoDetail.noPiso')}</p>
      )}
    </main>
  );
}
