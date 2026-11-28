import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/services.css';

interface ServiceItem {
  id: string;
  title: string;
  descriptionParagraphs: string[];
  subServices: string[];
}

export const Services: React.FC = () => {
  const [openIndices, setOpenIndices] = useState<number[]>([]);
  const { t } = useTranslation();

  const rawItems = t('services.items', { returnObjects: true });
  const servicesData: ServiceItem[] = Array.isArray(rawItems) ? rawItems : [];

  const toggleAccordion = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section id="services" className="services-container">
      <div className="services-card">
        <h2 className="services-title">{t('services.title')}</h2>
        <hr className="services-divider" />

        <div className="services-list">
          {servicesData.map((service, index) => {
            const isOpen = openIndices.includes(index);

            return (
              <div
                key={index}
                className={`service-item ${isOpen ? 'is-open' : ''}`}
              >
                <div className="service-left-block">
                  <div className="service-axis">
                    <span className="service-bullet" />
                    <div className="service-line" />
                  </div>

                  <div className="service-main-column">
                    <div
                      className="service-header"
                      onClick={() => toggleAccordion(index)}
                    >
                      <div className="service-title-group">
                        <span className="service-id">{service.id}</span>
                        <h3 className="service-name">{service.title}</h3>
                      </div>

                      <span className="service-preview-tags">
                        {service.subServices.join(' • ')}
                      </span>
                    </div>

                    <div className="service-body">
                      <div className="service-body-inner">
                        <div className="service-description">
                          {service.descriptionParagraphs.map((p, i) => (
                            <p key={i}>{p}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="service-right-block">
                  <div className="service-body">
                    <div className="service-body-inner">
                      <ul className="service-sublist">
                        {service.subServices.map((sub, i) => (
                          <li key={i} className="service-subitem">
                            <span className="sub-text">{sub}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;