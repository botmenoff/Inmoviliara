import style from './ProgressBar.module.css';
import { useState } from 'react';
import PrimaryButton from '../PrimaryButton/PrimaryButton';
import { useTranslation } from 'react-i18next';

interface ProgressBarProps {
  steps: number;
  lastText: string;
  onStepChange: (step: number) => void; // Callback para enviar el paso al componente padre
  isNextDisabled?: boolean; // Prop opcional para deshabilitar el botón "Siguiente"
}

export default function ProgressBar({
  steps,
  lastText,
  onStepChange,
  isNextDisabled = false, // Por defecto está en false
}: ProgressBarProps) {
  const [currentStep, setCurrentStep] = useState(1); // Paso inicial
  const { t } = useTranslation();

  const handleBack = () => {
    if (currentStep > 1) {
      const newStep = currentStep - 1;
      setCurrentStep(newStep);
      onStepChange(newStep); // Enviar el paso al padre
    }
  };

  const handleNext = () => {
    if (currentStep < steps) {
      const newStep = currentStep + 1;
      setCurrentStep(newStep);
      onStepChange(newStep); // Enviar el paso al padre
    }
  };

  const progress = (currentStep / steps) * 100; // Cálculo del progreso

  return (
    <div className={style.global}>
      <div className={style.progressContainer}>
        <div className={style.progressBar} style={{ width: `${progress}%` }} />
      </div>

      <div className={style.buttonContainer}>
        <div className={style.buttonReteneor}>
          <PrimaryButton text={t('components.progresBar.atras')} onClick={handleBack} disabled={currentStep === 1} />
        </div>
        <div className={style.buttonReteneor}>
          <PrimaryButton
            text={currentStep === steps - 1 ? lastText : t('components.progresBar.siguiente')}
            onClick={handleNext}
            disabled={isNextDisabled || currentStep === steps}
          />
        </div>
      </div>
    </div>
  );
}
