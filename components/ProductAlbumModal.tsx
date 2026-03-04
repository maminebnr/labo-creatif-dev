"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./ProductAlbumModal.module.css";

interface ProductImage {
  id: string;
  url?: string;
  alt?: string;
}

interface ProductAlbumModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    title: string;
    reference?: string;
    description: string;
    images: ProductImage[];
    color: string;
  };
}

const ProductAlbumModal: React.FC<ProductAlbumModalProps> = ({
  isOpen,
  onClose,
  product,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setCurrentSlide(0);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        handlePrevious();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
    }
    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, currentSlide, product.images]);

  const handleNext = () => {
    if (product.images && product.images.length > 0) {
      setCurrentSlide((prev) => (prev + 1) % product.images.length);
    }
  };

  const handlePrevious = () => {
    if (product.images && product.images.length > 0) {
      setCurrentSlide((prev) => (prev - 1 + product.images.length) % product.images.length);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  if (!isOpen) return null;

  const currentImage = product.images && product.images.length > 0 
    ? product.images[currentSlide] 
    : null;

  return (
    <div className={styles.albumOverlay} onClick={onClose}>
      <div
        className={styles.albumContent}
        onClick={(e) => e.stopPropagation()}
      >
        <button className={styles.closeButton} onClick={onClose}>
          <span>×</span>
        </button>

        <div className={styles.albumHeader} style={{ backgroundColor: product.color }}>
          <div>
            <h2 className={styles.albumTitle}>{product.title}</h2>
            {product.reference && (
              <p className={styles.reference}>Réf: {product.reference}</p>
            )}
          </div>
          <p className={styles.albumDescription}>{product.description}</p>
        </div>

        <div className={styles.albumBody}>
          {product.images && product.images.length > 0 ? (
            <div className={styles.sliderContainer}>
              <div className={styles.sliderWrapper}>
                <div
                  className={styles.slidesContainer}
                  style={{
                    transform: `translateX(-${currentSlide * 100}%)`,
                  }}
                >
                  {product.images.map((image, index) => (
                    <div key={image.id || index} className={styles.slide}>
                      <div className={styles.imageContainer}>
                        {image.url ? (
                          <Image
                            src={image.url}
                            alt={image.alt || product.title}
                            fill
                            className={styles.slideImage}
                            priority={index === currentSlide}
                          />
                        ) : (
                          <div
                            className={styles.placeholderImage}
                            style={{ backgroundColor: product.color + "20" }}
                          >
                            <div className={styles.placeholderIcon}>📷</div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {product.images.length > 1 && (
                <>
                  <button
                    className={styles.navButton}
                    onClick={handlePrevious}
                    aria-label="Previous slide"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M15 18L9 12L15 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <button
                    className={`${styles.navButton} ${styles.navButtonNext}`}
                    onClick={handleNext}
                    aria-label="Next slide"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9 18L15 12L9 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  <div className={styles.dotsContainer}>
                    {product.images.map((_, index) => (
                      <button
                        key={index}
                        className={`${styles.dot} ${
                          index === currentSlide ? styles.dotActive : ""
                        }`}
                        onClick={() => goToSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                        style={{
                          backgroundColor:
                            index === currentSlide ? product.color : "rgba(255, 255, 255, 0.5)",
                        }}
                      />
                    ))}
                  </div>

                  <div className={styles.slideCounter}>
                    {currentSlide + 1} / {product.images.length}
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className={styles.noImages}>
              <p>No images available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductAlbumModal;
