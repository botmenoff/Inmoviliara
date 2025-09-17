import { useState } from "react";
import Image from "next/image";
import style from "./ServiceBloks.module.css";
import { StaticImageData } from "next/image";

interface ServiceBlokcProps {
  imageSrc: StaticImageData;
  text: string;
  onClickChange: (isSelected: boolean) => void;
  noClick?: boolean; // ✅ nueva prop opcional
}

export default function ServiceBlokc({
  imageSrc,
  text,
  onClickChange,
  noClick = false,
}: ServiceBlokcProps) {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    if (noClick) return; // ✅ ignorar si está desactivado
    const newIsClicked = !isClicked;
    setIsClicked(newIsClicked);
    onClickChange(newIsClicked);
  };

  return (
    <div
      className={`${style.container} ${isClicked ? style.clicked : ""} ${noClick ? style.noClick : ""}`}
      onClick={handleClick}
    >
      <div className={style.imageWrapper}>
        <Image src={imageSrc} alt={text} width={60} height={60} />
      </div>
      <p className={style.text}>{text}</p>
    </div>
  );
}
