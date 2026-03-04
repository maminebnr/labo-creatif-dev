"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import styles from "./PortfolioModal.module.css";
import ProductAlbumModal from "./ProductAlbumModal";

interface ProductImage {
  id: string;
  url?: string;
  alt?: string;
}

interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  image?: string;
  reference?: string;
  images?: ProductImage[];
}

interface PortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: {
    title: string;
    description: string;
    portfolio: PortfolioItem[];
    color: string;
  };
}

const PortfolioModal: React.FC<PortfolioModalProps> = ({
  isOpen,
  onClose,
  service,
}) => {
  const t = useTranslations("PortfolioModal");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<PortfolioItem | null>(null);
  const isCorporateGifts = service.title === "CORPORATE GIFTS" || service.title === "CADEAUX ENTREPRISE";

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setCurrentSlide(0);
      setSelectedProduct(null);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleNext = () => {
    if (service.portfolio && service.portfolio.length > 0) {
      setCurrentSlide((prev) => (prev + 1) % service.portfolio.length);
    }
  };

  const handlePrevious = () => {
    if (service.portfolio && service.portfolio.length > 0) {
      setCurrentSlide((prev) => (prev - 1 + service.portfolio.length) % service.portfolio.length);
    }
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedProduct) {
          setSelectedProduct(null);
        } else {
          onClose();
        }
      } else if (!selectedProduct && !isCorporateGifts) {
        if (e.key === "ArrowLeft") {
          handlePrevious();
        } else if (e.key === "ArrowRight") {
          handleNext();
        }
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
    }
    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, selectedProduct, isCorporateGifts, service.portfolio.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const handleProductClick = (product: PortfolioItem) => {
    if (product.images && product.images.length > 0) {
      setSelectedProduct(product);
    }
  };

  if (!isOpen) return null;

  const currentItem = service.portfolio && service.portfolio.length > 0 
    ? service.portfolio[currentSlide] 
    : null;

  return (
    <>
      <div className={styles.modalOverlay} onClick={onClose}>
        <div
          className={styles.modalContent}
          onClick={(e) => e.stopPropagation()}
        >
          <button className={styles.closeButton} onClick={onClose}>
            <span>×</span>
          </button>

          <div className={styles.modalHeader} style={{ backgroundColor: service.color }}>
            <h2 className={styles.modalTitle}>{service.title}</h2>
            <p className={styles.modalSubtitle}>{service.description}</p>
          </div>

          <div className={styles.modalBody}>
            {service.portfolio && service.portfolio.length > 0 ? (
              isCorporateGifts ? (
                <div className={styles.productsGrid}>
                  {service.portfolio.map((product, index) => (
                    <div
                      key={product.id || index}
                      className={styles.productCard}
                      onClick={() => handleProductClick(product)}
                      style={{ cursor: product.images && product.images.length > 0 ? "pointer" : "default" }}
                    >
                      <div className={styles.productImageContainer}>
                        {product.image ? (
                          <Image
                            src={product.image}
                            alt={product.title}
                            width={300}
                            height={200}
                            className={styles.productImage}
                          />
                        ) : (
                          <div
                            className={styles.productPlaceholder}
                            style={{ backgroundColor: service.color + "20" }}
                          >
                            <div className={styles.productPlaceholderIcon}>📦</div>
                          </div>
                        )}
                      </div>
                      <div className={styles.productInfo}>
                        <h3 className={styles.productTitle}>{product.title}</h3>
                        {product.reference && (
                          <p className={styles.productReference}>Réf: {product.reference}</p>
                        )}
                        <p className={styles.productDescription}>{product.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={styles.sliderContainer}>
                  <div className={styles.sliderWrapper}>
                    <div
                      className={styles.slidesContainer}
                      style={{
                        transform: `translateX(-${currentSlide * 100}%)`,
                      }}
                    >
                      {service.portfolio.map((item, index) => (
                        <div key={item.id || index} className={styles.slide}>
                          <div className={styles.imageContainer}>
                            {item.image ? (
                              <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className={styles.slideImage}
                                priority={index === currentSlide}
                              />
                            ) : (
                              <div
                                className={styles.placeholderImage}
                                style={{ backgroundColor: service.color + "20" }}
                              >
                                <div className={styles.placeholderIcon}>🎨</div>
                              </div>
                            )}
                          </div>
                          <div className={styles.slideInfo}>
                            <h3 className={styles.slideTitle}>{item.title}</h3>
                            <p className={styles.slideDescription}>{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {service.portfolio.length > 1 && (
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
                        {service.portfolio.map((_, index) => (
                          <button
                            key={index}
                            className={`${styles.dot} ${
                              index === currentSlide ? styles.dotActive : ""
                            }`}
                            onClick={() => goToSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                            style={{
                              backgroundColor:
                                index === currentSlide ? service.color : "rgba(255, 255, 255, 0.5)",
                            }}
                          />
                        ))}
                      </div>

                      <div className={styles.slideCounter}>
                        {currentSlide + 1} / {service.portfolio.length}
                      </div>
                    </>
                  )}
                </div>
              )
            ) : (
              <div className={styles.noPortfolio}>
                <p>{t("comingSoon")}</p>
              </div>
            )}
          </div>

          <div className={styles.modalFooter}>
            <button
              className={styles.contactButton}
              style={{ backgroundColor: service.color }}
              onClick={() => {
                window.location.href = `mailto:sheimakhaznadar@labo-creatif.com,medinekharrat@labo-creatif.com?subject=Inquiry about ${service.title}`;
              }}
            >
              {t("getQuote")} {service.title}
            </button>
          </div>
        </div>
      </div>

      {selectedProduct && (
        <ProductAlbumModal
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          product={{
            title: selectedProduct.title,
            reference: selectedProduct.reference,
            description: selectedProduct.description,
            images: selectedProduct.images || [],
            color: service.color,
          }}
        />
      )}
    </>
  );
};

export default PortfolioModal;
