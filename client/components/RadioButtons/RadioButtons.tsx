import { useState } from "react";
import style from "./RadioButtons.module.css"; // Estilo para el componente

interface RadioButtonsProps {
  label: string; // Texto pegado a la izquierda
  maxCount: number; // Número máximo
  onCountChange: (newCount: number) => void; // Función para notificar el cambio en el contador
}

export default function RadioButtons({ label, maxCount, onCountChange }: RadioButtonsProps) {
  // Estado para controlar el número de cosas
  const [count, setCount] = useState(0);

  // Funciones para aumentar y disminuir el número
  const increment = () => {
    if (count < maxCount) {
      const newCount = count + 1;
      setCount(newCount);
      onCountChange(newCount); // Notificar al componente padre
    }
  };

  const decrement = () => {
    if (count > 0) {
      const newCount = count - 1;
      setCount(newCount);
      onCountChange(newCount); // Notificar al componente padre
    }
  };

  return (
    <div className={style.container}>
      <div className={style.selector}>
        {/* Envolviendo todo en un div para distribuirlos entre los extremos */}
        <div className={style.leftSide}>
          {/* Mostrar el texto pegado a la izquierda */}
          <span className={style.label}>{label}</span>
        </div>
        
        <div className={style.rightSide}>
          {/* Botones de incremento y decremento */}
          <button onClick={decrement} className={style.button}>-</button>
          <span className={style.count}>{count}</span>
          <button onClick={increment} className={style.button}>+</button>
        </div>
      </div>
      <hr className={style.separator} />
    </div>
  );
}
