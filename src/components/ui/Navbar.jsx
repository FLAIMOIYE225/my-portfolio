import "./Navbar.css";
// import { useState } from "react";
import tabs from "../../constants/tabs";
import { useTranslation } from 'react-i18next';

const Navbar = ({activeTab, setActiveTab, setIsModalOpen, isOpen = false, onNavigate = () => {}}) => {
  const { t } = useTranslation();

  return (
    <nav id="primary-navigation" className={`navbar${isOpen ? ' is-open' : ''}`} aria-label={t('header.mainNavigation')}>
      <ul className="tab-container">
        {tabs.map((tab) => (
          <li
            key={tab.id}
            className={`tab ${activeTab === tab.id ? "active" : ""}`}
          >
            <a
              href={tab.id === 'contact' ? '#contact' : `#${tab.id}`}
              onClick={(event) => {
                if (tab.id === 'contact') {
                  event.preventDefault();
                  setIsModalOpen(true);
                }
                setActiveTab(tab.id);
                onNavigate();
              }}
            >
              {t(`navigation.${tab.translationKey}`)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
