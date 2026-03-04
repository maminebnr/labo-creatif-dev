"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { useParams } from "next/navigation";
import styles from "./index.module.css";
import paren from "../Assets/paranthese.svg";
import Link from "next/link";

import Image from "next/image";
import logog from "../Assets/labo.png";

import AnimatedCounter from "../../components/AnimatedCounter";
import branding from "../Assets/BRANDING.jpg";
import MARKETING from "../Assets/MARKETING.jpg";
import GIFTS from "../Assets/GIFTS.jpg";
import SHOOTING from "../Assets/SHOOTING.jpg";
import PRINTING from "../Assets/PRINTING.jpg";
import WEB from "../Assets/WEB.jpg";

import LogosMarquee from "../../components/LogosMarquee";
import PortfolioModal from "../../components/PortfolioModal";

export default function Home() {
  const params = useParams();
  const locale = params.locale as string;
  const ClientsLoopAny = ClientsLoop as unknown as React.ComponentType<any>;
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const logos = Array.from({ length: 17 }, (_, i) => `/clients/${i + 1}.png`);
  function ClientsLoop() {
    return (
      <div className="overflow-hidden py-4">
        <div className="flex min-w-max animate-scroll space-x-4">
          {[...logos, ...logos].map((logo, index) => (
            <img
              key={index}
              src={logo.startsWith("/") ? logo : `/${logo}`}
              alt={`client-${index}`}
              className="h-[80px] w-auto  sm:h-[80px] md:h-[80px]  lg:h-[100px]  xl:h-[150px]  "
            />
          ))}
        </div>
      </div>
    );
  }
  const t = useTranslations("HomePage");
  const tRequest = useTranslations("Request");
  const servicesData = t.raw("expertise.services") as any[];
  const services = servicesData.map((service, index) => ({
    title: service.title,
    description: service.description,
    image: [branding, MARKETING, GIFTS, SHOOTING, PRINTING, WEB][index],
    portfolio: service.portfolio || [],
    color: index % 2 === 0 ? "#b7ea00" : "#6c36fe", // Green for even, Purple for odd
  }));

  const testimonials = [
    {
      id: 1,
      clientNumber: t("successStories.testimonials.0.clientNumber"),
      name: t("successStories.testimonials.0.name"),
      text: t("successStories.testimonials.0.text"),
      rating: t("successStories.testimonials.0.rating"),
    },
  ];
  return (
    <div className={styles.container}>
      <section className={styles.headerSection}>
        <div className={styles.Grand}>
          <h1 className={styles.GrandTitle}>{t("headerSection.grandTitle")}</h1>
          <p>{t("headerSection.subtitle")}</p>
        </div>
        <div className={styles.Petit}>
          <a
            href="/CATALOGUE.pdf"
            download="Labo-Creatif-Catalogue.pdf"
            className={styles.neonShadow}
          >
            <span>{t("headerSection.contactButton")}</span>
          </a>
        </div>
      </section>
      <section className={styles.expertise}>
        <div className={styles.title}>
          <h2>{t("expertise.title")}</h2>
          <p className={styles.tagline}>{t("expertise.tagline")}</p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <div
              key={index}
              className={styles.serviceCard}
              onClick={() => setSelectedService(index)}
              style={{ cursor: "pointer" }}
            >
              <div className={styles.serviceHeader}>
                <h3>{service.title}</h3>
              </div>

              <div className={styles.serviceBody}>
                <p className={styles.description}>{service.description}</p>
                <div className={styles.imagePlaceholder}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    className={styles.serviceImage}
                  />
                </div>
                <div className={styles.viewPortfolio}>
                  {t("expertise.viewPortfolio")}
                </div>
              </div>
            </div>
          ))}
        </div>

        <a
          href={`mailto:sheimakhaznadar@labo-creatif.com,medinekharrat@labo-creatif.com?subject=${encodeURIComponent(
            tRequest("title")
          )}`}
          className={styles.quoteButton}
        >
          {t("expertise.quoteButton")}
        </a>
      </section>
      <section className={styles.successStories}>
        <div className={styles.storiesContainer}>
          <div className={styles.rightSection}>
            <div className={styles.testimonialHeader}>
              <div className={styles.quoteIcon}>
                <Image src={paren} alt="Quote Icon" />
              </div>
              <h2 className={styles.testimonialTitle}>
                {t("successStories.testimonialTitle")}
              </h2>
            </div>
            <div className={styles.testimonials}>
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className={styles.testimonialCard}>
                  <h3>{testimonial.clientNumber}</h3>
                  <p className={styles.testimonialText}>{testimonial.text}</p>
                  <div className={styles.rating}>
                    <span className={styles.stars}>{testimonial.rating}</span>
                    <span className={styles.clientName}>
                      - {testimonial.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.curvedLoopSection}>
        <ClientsLoopAny logos={logos} height={50} gap={28} duration={60} />
      </section>

      <section className={styles.whyChooseUsSection}>
        <div className={styles.whyChooseUsContainer}>
          <div className={styles.title}>
            <h2>{t("whyChooseUs.title")}</h2>
            <p className={styles.tagline}>{t("whyChooseUs.subtitle")}</p>
          </div>
          <div className={styles.benefitsGrid}>
            {t.raw("whyChooseUs.benefits").map((benefit: any, index: number) => (
              <div key={index} className={styles.benefitCard}>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.catalogsSection}>
        <div className={styles.catalogsContainer}>
          <div className={styles.title}>
            <h2>{t("catalogs.title")}</h2>
            <p className={styles.tagline}>{t("catalogs.subtitle")}</p>
          </div>
          <div className={styles.catalogsGrid}>
            {t.raw("catalogs.items").map((catalog: any, index: number) => (
              <div key={index} className={styles.catalogCard}>
                <h3>{catalog.title}</h3>
                <p>{catalog.description}</p>
                <a
                  href="/CATALOGUE.pdf"
                  download="Labo-Creatif-Catalogue.pdf"
                  className={styles.catalogButton}
                >
                  {catalog.button}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.statisticsSection}>
        <div className={styles.statsContainer}>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>
              <AnimatedCounter
                target={200}
                prefix="+"
                className={styles.counterNumber}
                duration={2500}
              />
            </div>
            <div className={styles.statLabel}>
              {t("statistics.projectsCompleted")}
            </div>
          </div>

          <div className={styles.statItem}>
            <div className={styles.statNumber}>
              <AnimatedCounter
                target={50}
                prefix="+"
                className={styles.counterNumber}
                duration={2000}
              />
            </div>
            <div className={styles.statLabel}>
              {t("statistics.satisfiedClients")}
            </div>
          </div>

          <div className={styles.statItem}>
            <div className={styles.statNumber}>
              <AnimatedCounter
                target={100}
                prefix="+"
                className={styles.counterNumber}
                duration={2300}
              />
            </div>
            <div className={styles.statLabel}>
              {t("statistics.sleeplessNights")}
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className={styles.footer}>
        <div className={styles.footerContainer}>
          <div className={styles.footerTop}>
            <div className={styles.footerLeft}>
              <h2 className={styles.footerTitle}>{t("footer.title")}</h2>
              <div className={styles.footerImage}>
                <Image
                  src={logog}
                  alt="Contact Us"
                  className={styles.footerImageIcon}
                />
              </div>
            </div>

            <div className={styles.footerCenter}>
              <div className={styles.footerMenu}>
                <h3>{t("footer.menu.title")}</h3>
                <ul>
                  {t.raw("footer.menu.links").map((link: any, index: number) => (
                    <li key={index}>
                      <Link href={`/${locale}${link.path}`}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.footerServices}>
                <h3>{t("footer.services.title")}</h3>
                <ul>
                  {t.raw("footer.services.links").map((link: any, index: number) => (
                    <li key={index}>
                      <a href={link.path}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.footerRight}>
              <div className={styles.contactInfo}>
                <div className={styles.contactItem}>
                  <h3>{t("footer.address.title")}</h3>
                  <p>
                    {t("footer.address.line1")}
                    <br />
                    {t("footer.address.line2")}
                  </p>
                </div>

                <div className={styles.contactItem}>
                  <h3>{t("footer.phone.title")}</h3>
                  <p>
                    {t("footer.phone.line1")}
                    <br />
                    {t("footer.phone.line2")}
                  </p>
                </div>

                <div className={styles.contactItem}>
                  <h3>{t("footer.email.title")}</h3>
                  <p>
                    {t("footer.email.line1")}
                    <br />
                    {t("footer.email.line2")}
                  </p>
                </div>

                <div className={styles.socialMedia}>
                  <div className={styles.socialIcon}>FB</div>
                  <div className={styles.socialIcon}>IG</div>
                  <div className={styles.socialIcon}>TK</div>
                </div>

                <div className={styles.workingHours}>
                  <p>{t("footer.workingHours")}</p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <div className={styles.newsletterSection}>
              <h3>{t("footer.newsletter.title")}</h3>
              <p>{t("footer.newsletter.description")}</p>
              <form className={styles.newsletterForm} onSubmit={(e) => {
                e.preventDefault();
                const email = (e.target as HTMLFormElement).querySelector<HTMLInputElement>('input[type="email"]')?.value;
                if (email) {
                  window.location.href = `mailto:sheimakhaznadar@labo-creatif.com?subject=Newsletter Subscription&body=Email: ${email}`;
                }
              }}>
                <input
                  type="email"
                  placeholder={t("footer.newsletter.placeholder")}
                  required
                />
                <button type="submit">{t("footer.newsletter.button")}</button>
              </form>
            </div>

            <div className={styles.contactFormSection}>
              <h3>{t("footer.contactForm.title")}</h3>
              <form className={styles.contactForm} onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const formData = new FormData(form);
                const name = formData.get('name');
                const email = formData.get('email');
                const phone = formData.get('phone');
                const message = formData.get('message');
                window.location.href = `mailto:sheimakhaznadar@labo-creatif.com,medinekharrat@labo-creatif.com?subject=Contact Form - ${name}&body=Name: ${name}%0D%0AEmail: ${email}%0D%0APhone: ${phone}%0D%0A%0D%0AMessage:%0D%0A${message}`;
              }}>
                <input
                  type="text"
                  name="name"
                  placeholder={t("footer.contactForm.name")}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder={t("footer.contactForm.email")}
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder={t("footer.contactForm.phone")}
                />
                <textarea
                  name="message"
                  placeholder={t("footer.contactForm.message")}
                  rows={4}
                  required
                ></textarea>
                <button type="submit">{t("footer.contactForm.send")}</button>
              </form>
            </div>
          </div>

          <div className={styles.footerCopyright}>
            <p>{t("footer.copyright")}</p>
          </div>
        </div>
      </footer>

      {selectedService !== null && (
        <PortfolioModal
          isOpen={selectedService !== null}
          onClose={() => setSelectedService(null)}
          service={services[selectedService]}
        />
      )}
    </div>
  );
}
