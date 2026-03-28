"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isTransparentCover, setIsTransparentCover] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            // On cible uniquement les sections vraiment bleues/sombres
            const sectionsToObserve = document.querySelectorAll("#diagnostic, #experience");
            let isOver = false;

            sectionsToObserve.forEach(section => {
                const rect = section.getBoundingClientRect();
                // Le header devient transparent UNIQUEMENT quand le haut de l'écran (le haut du header) 
                // a franchi le haut de la section (rect.top <= 0). Ainsi, aucune bande blanche n'apparaît.
                // 80px correspond à la hauteur approximative du menu.
                if (rect.top <= 0 && rect.bottom >= 80) {
                    isOver = true;
                }
            });

            setIsTransparentCover(isOver);
        };

        handleScroll(); // Init

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
    const closeMobileMenu = () => setMobileMenuOpen(false);

    return (
        <header className={`header ${scrolled ? "scrolled" : ""} ${(scrolled && isTransparentCover) ? "header-transparent-override" : ""}`}>
            <div className="header-container">
                <div className="logo-container">
                    <Image src="/logo.png" alt="Le Belfortain Logo" width={100} height={100} className="logo-img" />
                    <span className="logo-text">LE BELFORTAIN</span>
                </div>

                <nav className="desktop-nav">
                    <ul>
                        <li><a href="#presentation">Le Salon</a></li>

                        <li><a href="#services">Prestations</a></li>
                        <li><a href="#galerie">Galerie</a></li>
                        <li><a href="#diagnostic">Diagnostic</a></li>
                    </ul>
                </nav>

                <div className="header-actions">
                    <a href="https://www.planity.com/le-belfortain-coiffure-et-barbier-90300-valdoie" target="_blank" rel="noopener noreferrer" className="btn-primary d-none-mobile">
                        Réserver sur Planity
                    </a>

                    <button className="mobile-menu-btn" onClick={toggleMobileMenu} aria-label="Menu">
                        {mobileMenuOpen ? (
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
                        )}
                    </button>
                </div>
            </div>

            <div className={`mobile-nav-overlay ${mobileMenuOpen ? "open" : ""}`}>
                <nav className="mobile-nav">
                    <ul>
                        <li><a href="#presentation" onClick={closeMobileMenu}>Le Salon</a></li>
                        <li><a href="#experience" onClick={closeMobileMenu}>L'Expérience</a></li>
                        <li><a href="#galerie" onClick={closeMobileMenu}>Galerie</a></li>
                        <li><a href="#contact" onClick={closeMobileMenu}>Contact</a></li>
                        <li className="mobile-nav-cta">
                            <a href="https://www.planity.com/le-belfortain-coiffure-et-barbier-90300-valdoie" target="_blank" rel="noopener noreferrer" className="btn-primary" onClick={closeMobileMenu}>
                                Réserver sur Planity
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
