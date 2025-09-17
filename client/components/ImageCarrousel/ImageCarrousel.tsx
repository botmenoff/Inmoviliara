import React from "react";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import styles from "./ImageCarrousel.module.css";

interface ImageCarrouselProps {
  urls: string[];
  showThumbnails?: boolean;
  showFullscreenButton?: boolean;
  showPlayButton?: boolean;
  showBullets?: boolean;
  showIndex?: boolean;
  fullscreen?: boolean;
  onClose?: () => void;
}

export const ImageCarrousel: React.FC<ImageCarrouselProps> = ({
  urls,
  showThumbnails,
  showFullscreenButton,
  showPlayButton,
  showBullets,
  showIndex,
  fullscreen = false,
  onClose,
}) => {
  const items = urls.map((url) => ({
    original: process.env.NEXT_PUBLIC_MIN_URL + url,
    thumbnail: process.env.NEXT_PUBLIC_MIN_URL + url,
  }));

  return (
    <div className={fullscreen ? styles.fullscreenOverlay : ""}>
      {fullscreen && (
        <button className={styles.closeButton} onClick={onClose}>
          ❌
        </button>
      )}
      <ImageGallery
        items={items}
        showThumbnails={showThumbnails}
        showFullscreenButton={showFullscreenButton}
        showPlayButton={showPlayButton}
        showBullets={showBullets}
        showIndex={showIndex}
      />
    </div>
  );
};
