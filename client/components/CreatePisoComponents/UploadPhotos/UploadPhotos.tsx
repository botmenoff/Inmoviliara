import { useState } from "react";
import Image from "next/image";
import style from "./UploadPhotos.module.css";
import CameraIcon from "@/public/icons/camara.png";
import { useTranslation } from 'react-i18next';

export default function UploadPhotos({ onImagesChange }: { onImagesChange: (images: File[]) => void }) {
    const [images, setImages] = useState<File[]>([]);
    const [error, setError] = useState<string | null>(null);
    const { t } = useTranslation();

    // Manejar la selección de archivos
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files) {
            const selectedFiles = Array.from(event.target.files);
            handleImages(selectedFiles);
        }
    };

    // Manejar arrastrar y soltar archivos
    const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        const selectedFiles = Array.from(event.dataTransfer.files);
        handleImages(selectedFiles);
    };

    // Validar y agregar imágenes
    const handleImages = (selectedFiles: File[]) => {
        const newImages = [...images, ...selectedFiles];
        setImages(newImages);
        setError(null);
        onImagesChange(newImages);
    };

    // Eliminar una imagen específica
    const removeImage = (index: number) => {
        const updatedImages = images.filter((_, i) => i !== index);
        setImages(updatedImages);
        onImagesChange(updatedImages);
    };

    return (
        <div
            className={style.uploadContainer}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
        >
            <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                className={style.fileInput}
            />
            <div className={style.uploadBox}>
                <Image src={CameraIcon} alt="Upload" width={80} height={80} />
                <p>{t('components.uploadphotos.text')}</p>
            </div>

            <div className={style.previewContainer}>
                {images.map((image, index) => (
                    <div key={index} className={style.previewImage}>
                        <Image
                            src={URL.createObjectURL(image)}
                            alt="Preview"
                            width={60}
                            height={60}
                            objectFit="cover"
                        />
                        <button className={style.deleteButton} onClick={() => removeImage(index)}>✖</button>
                    </div>
                ))}
            </div>

            {error && <p className={style.errorText}>{error}</p>}
        </div>
    );
}
