import { useState, useEffect } from "react";
import style from "./CreatePiso.module.css";
import Navbar from "@/components/Navbar/Navbar";
import ProgressBar from "@/components/ProgressBar/ProgressBar";
import SelectType from "@/components/CreatePisoComponents/SelectType/SelectType";
import dynamic from "next/dynamic";
import RadioButtons from "@/components/RadioButtons/RadioButtons";
import TextInput from "@/components/TextInput/Input";
import ServiceBlokc from "@/components/CreatePisoComponents/ServiceBloks/ServiceBloks";
import AireIcon from "@/public/icons/aire-acondicionado.png"
import TvIcon from "@/public/icons/monitor-de-tv.png"
import LavadoraIcon from "@/public/icons/lavadora.png"
import CocinaIcon from "@/public/icons/cocina.png"
import CalefaccionIcon from "@/public/icons/calentador.png"
import PiscinaIcon from "@/public/icons/piscina.png"
import WifiIcon from "@/public/icons/wifi.png"
import GarajeIcon from "@/public/icons/garaje.png"
import TerrenoIcon from "@/public/icons/terreno.png"
import Selector from "@/components/Selector/Selector";
import TerrazaIcon from "@/public/icons/terraza.png";
import BalconIcon from "@/public/icons/balcon.png";
import JardinIcon from "@/public/icons/jardin.png";
import PisoInterface from "../../interfaces/CreatePiso-Interface"
import UploadPhotos from "@/components/CreatePisoComponents/UploadPhotos/UploadPhotos";
import pisoServices from "@/services/piso.services";
import { useRouter } from 'next/navigation';
import { useSpinner } from '@/context/SpinnerContext';
import { useTranslation } from 'react-i18next';
import { getToken } from "@/services/cookies.services";

// Cargar MapLocation dinámicamente para evitar problemas en SSR
const MapLocation = dynamic(() => import("@/components/CreatePisoComponents/MapLocation/MapLocation"), { ssr: false });

interface AddressData {
  houseNumber?: string;
  street: string;
  postalCode: string;
  city: string;
}

interface ServicesData {
  aire: boolean,
  tv: boolean,
  galeria: boolean,
  cocina: boolean,
  calefaccion: boolean,
  piscina: boolean,
  wifi: boolean,
  garaje: boolean,
  terraza: boolean,
  balcon: boolean,
  jardin: boolean,
  terreno: boolean
}

interface GeneralData {
  name: string;
  description: string;
  price: number;
  pisoType: "casa" | "piso" | "";
  pisoMonatary: "comprar" | "alquilar" | "";
  groupLocation: 'valles' | 'barcelones' | 'emporda' | '';
  numberOfRooms: number;
  numberOfBathrooms: number;
  squareMeters: number,
  squareMetersTerreno: number
}

export default function CrearPiso() {
  const { t } = useTranslation();
  const router = useRouter(); // Initialize the router
  const { showSpinner, hideSpinner } = useSpinner();
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);
  const [currentStep, setCurrentStep] = useState(1);
  const [isButtonEnabled, setIsButtonEnabled] = useState(true);
  const [addressData, setAddressData] = useState<AddressData>({
    houseNumber: "",
    street: "",
    postalCode: "",
    city: "",
  });

  const [selectedServices, setSelectedServices] = useState<ServicesData>({
    aire: false,
    tv: false,
    galeria: false,
    cocina: false,
    calefaccion: false,
    piscina: false,
    wifi: false,
    garaje: false,
    terraza: false,
    balcon: false,
    jardin: false,
    terreno: false
  });

  const [generalData, setGeneralData] = useState<GeneralData>({
    name: "",
    description: "",
    price: 0,
    pisoType: "",
    pisoMonatary: "",
    numberOfRooms: 0,
    numberOfBathrooms: 0,
    squareMeters: 0,
    squareMetersTerreno: 0,
    groupLocation: ''
  });

  // Función para manejar el clic en un servicio
  const handleServiceClick = (service: keyof ServicesData) => {
    setSelectedServices((prevState) => ({
      ...prevState,
      [service]: !prevState[service],
    }));
  };

  const handleGeneralDataChange = (field: keyof GeneralData, value: string | number) => {
    setGeneralData((prevState) => ({
      ...prevState,
      [field]: value,
    }));
  };

  const handleSetAddressData = (data: AddressData) => {
    console.log(data);
    setAddressData(data);
  };

  // Función para recibir imágenes del componente hijo
  const handleImagesChange = (images: File[]) => {
    setUploadedImages(images);
  };

  const isAddressValid = () => Object.values(addressData).every((value) => value.trim() !== "");
  const isPisoValid = () => generalData.numberOfRooms > 0 && generalData.numberOfBathrooms > 0 && generalData.squareMeters > 0 && generalData.pisoMonatary != "" && generalData.pisoType != "" && generalData.groupLocation != "" && generalData.price != 0 && generalData.name != "" && generalData.description != "";
  const isServicesValid = () => Object.values(selectedServices).some(service => service === true);
  const isImagesValid = () => uploadedImages.length >= 5; // Verificar que haya al menos 5 imágenes

  useEffect(() => {
    if (currentStep === 1) {
      setIsButtonEnabled(!isAddressValid());
      console.log(addressData);
    } else if (currentStep === 2) {
      setIsButtonEnabled(!isPisoValid());
    } else if (currentStep === 3) {
      setIsButtonEnabled(!isServicesValid());
    } else if (currentStep === 4) {
      // Obtener las imaganes y hacer las peticiones
      setIsButtonEnabled(!isImagesValid());
      console.log(uploadedImages);
    } else if (currentStep === 5) {
      // Construir el objeto de la interface del piso
      const createPiso: PisoInterface = {
        name: generalData.name,
        description: generalData.description,
        price: generalData.price,
        squareMeters: generalData.squareMeters,
        numberOfRooms: generalData.numberOfRooms,
        numberOfBathrooms: generalData.numberOfBathrooms,
        pisoType: generalData.pisoType,
        pisoMonatary: generalData.pisoMonatary,
        groupLocation: generalData.groupLocation,

        // Location
        houseNumber: addressData.houseNumber,
        street: addressData.street,
        postalCode: addressData.postalCode,
        city: addressData.city,
        state: "Catalunya",
        country: "España",

        // Services
        cocina: selectedServices.cocina,
        galeria: selectedServices.galeria,
        aireAcondicionado: selectedServices.aire,
        wifi: selectedServices.wifi,
        tv: selectedServices.tv,
        garaje: selectedServices.garaje,
        piscina: selectedServices.piscina,
        calefaccion: selectedServices.calefaccion,
        terraza: selectedServices.terraza,
        balcon: selectedServices.balcon,
        jardin: selectedServices.jardin,
        terreno: selectedServices.terreno
      }
      // Hacer la peticion de crear un piso
      const token = getToken()
      if (token == undefined) {
        console.log("Este usuario no esta registrado");
      } else {
        showSpinner();
        console.log(createPiso);
        createPisoPetition(createPiso, token)
        hideSpinner();
      }
    }
  }, [currentStep, addressData, generalData, selectedServices, uploadedImages]);

  async function createPisoPetition(piso: PisoInterface, token: string) {
    const response = await pisoServices.createPiso(piso, token)
    if (response.piso._id == undefined) {
      console.log("Error al hacer la peticion");
    } else {
      pisoMediaPetition(response.piso._id, token, uploadedImages)
    }
  }

  async function pisoMediaPetition(pisoId: string, token: string, files: File[]) {
    for (const file of files) {
      try {
        const response = await pisoServices.uploadMedia(pisoId, file, token);
        console.log(`Imagen subida con éxito:`, response);
      } catch (error) {
        console.error("Error al subir la imagen:", error);
      }
    }
    router.push('/PisoDetail/' + pisoId);

  }

  const mapAddress = isAddressValid()
    ? `${addressData.houseNumber} ${addressData.street}, ${addressData.postalCode}, ${addressData.city}`
    : "Madrid, España";

  const stepsContent = [
    <div key="step1" className={style.steps}>
      <SelectType setData={handleSetAddressData} />
      <MapLocation address={mapAddress} width="600px" height="400px" />
    </div>,
    <div key="step2" className={style.steps}>
      <h1>{t('page.crearPiso.step2.title')}</h1>
      <div className={style.inputContainer}>
        <div className={style.individualInput}><TextInput value={generalData.name} onChange={(e) => handleGeneralDataChange("name", e.target.value)} placeholder={t('page.crearPiso.step2.nombrePlaceholder')} /></div>
        <div className={style.individualInput}><TextInput value={generalData.description} onChange={(e) => handleGeneralDataChange("description", e.target.value)} placeholder={t('page.crearPiso.step2.descripcionPlaceholder')} /></div>
        <div className={style.individualInput}><TextInput value={generalData.price === 0 ? '' : generalData.price} onChange={(e) => handleGeneralDataChange("price", e.target.value)} placeholder={t('page.crearPiso.step2.precioPlaceholder')}/></div>
      </div>
      <div className={style.selectorContainer}>
        <div className={style.selectorSection}>
          <Selector options={["piso", "casa"]} onSelect={(value) => handleGeneralDataChange("pisoType", value)} />
        </div>
        <div className={style.selectorSection}>
          <Selector options={["comprar", "alquilar"]} onSelect={(value) => handleGeneralDataChange("pisoMonatary", value)} />
        </div>
        <div className={style.selectorSection}>
          <Selector options={['valles', 'barcelones', 'emporda']} onSelect={(value) => handleGeneralDataChange("groupLocation", value)} />
        </div>
      </div>
      <div className={style.inputContainer}>
        <RadioButtons label={t('page.crearPiso.step2.dormitoriosPlaceholder')} maxCount={20} onCountChange={(count) => handleGeneralDataChange("numberOfRooms", count)} />
        <RadioButtons label={t('page.crearPiso.step2.lavabosPlaceholder')} maxCount={10} onCountChange={(count) => handleGeneralDataChange("numberOfBathrooms", count)} />
      </div>
      <TextInput value={generalData.squareMeters === 0 ? '' : generalData.squareMeters} onChange={(e) => handleGeneralDataChange("squareMeters", e.target.value)} placeholder={t('page.crearPiso.step2.metrosCuadradosPlaceholder')} />
    </div >,
    <div key="step3" className={style.steps}>
      <h1>{t('page.crearPiso.step3.title')}</h1>
      <div className={style.serviceContainer}>
        <ServiceBlokc imageSrc={AireIcon} text={t('components.services.aire')} onClickChange={() => handleServiceClick("aire")}></ServiceBlokc>
        <ServiceBlokc imageSrc={TvIcon} text={t('components.services.tv')} onClickChange={() => handleServiceClick("tv")}></ServiceBlokc>
        <ServiceBlokc imageSrc={LavadoraIcon} text={t('components.services.galeria')} onClickChange={() => handleServiceClick("galeria")}></ServiceBlokc>
        <ServiceBlokc imageSrc={CocinaIcon} text={t('components.services.cocina')} onClickChange={() => handleServiceClick("cocina")}></ServiceBlokc>
        <ServiceBlokc imageSrc={CalefaccionIcon} text={t('components.services.calefaccion')} onClickChange={() => handleServiceClick("calefaccion")}></ServiceBlokc>
        <ServiceBlokc imageSrc={PiscinaIcon} text={t('components.services.piscina')} onClickChange={() => handleServiceClick("piscina")}></ServiceBlokc>
        <ServiceBlokc imageSrc={WifiIcon} text={t('components.services.wifi')} onClickChange={() => handleServiceClick("wifi")}></ServiceBlokc>
        <ServiceBlokc imageSrc={GarajeIcon} text={t('components.services.garaje')} onClickChange={() => handleServiceClick("garaje")}></ServiceBlokc>
        <ServiceBlokc imageSrc={TerrazaIcon} text={t('components.services.terraza')} onClickChange={() => handleServiceClick("terraza")}></ServiceBlokc>
        <ServiceBlokc imageSrc={BalconIcon} text={t('components.services.balcon')} onClickChange={() => handleServiceClick("balcon")}></ServiceBlokc>
        <ServiceBlokc imageSrc={JardinIcon} text={t('components.services.jardin')} onClickChange={() => handleServiceClick("jardin")}></ServiceBlokc>
        <ServiceBlokc imageSrc={TerrenoIcon} text={t('components.services.terreno')} onClickChange={() => handleServiceClick("terreno")}></ServiceBlokc>
      </div>
      {selectedServices.terreno && (
        <div className={style.terrenoInput}>
          <TextInput
            value={generalData.squareMetersTerreno}
            onChange={(e) => handleGeneralDataChange("squareMetersTerreno", e.target.value)}
            placeholder="Metres del Terreny"
          />
        </div>
      )}    </div>,
    <div key="step4" className={style.steps}>
      <h1>{t('page.crearPiso.step4.title')}</h1>
      <UploadPhotos onImagesChange={handleImagesChange} />
    </div>,
  ];


  return (
    <main className={style.main}>
      <Navbar />
      <ProgressBar
        steps={stepsContent.length + 1}
        lastText={t('components.progresBar.textoFinal')}
        onStepChange={setCurrentStep}
        isNextDisabled={isButtonEnabled}
      />
      <div className={style.stepContent}>{stepsContent[currentStep - 1]}</div>
    </main>
  );
}
