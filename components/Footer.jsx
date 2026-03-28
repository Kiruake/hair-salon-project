export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-layout">
                    {/* Column 1: Contact/Intro */}
                    <div className="footer-col footer-intro">
                        <h3 className="footer-heading">À TRÈS VITE !</h3>
                        <h4 className="footer-subheading">Nous serions ravis de vous accueillir !</h4>
                        <p className="footer-text">
                            L'Art de l'Excellence à Belfort. Chaque détail est pensé pour votre bien-être. Confiez-nous votre image et profitez d'un moment de détente absolu.
                        </p>
                        <div className="social-icons">
                            <a href="https://www.instagram.com/le_belfortain_coiffure_barbier/" aria-label="Instagram">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                            </a>
                            <a href="https://www.facebook.com/profile.php?id=61573010604521" aria-label="Facebook">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Information */}
                    <div className="footer-col footer-info">
                        <div className="info-block">
                            <h4 className="info-title">TÉLÉPHONE</h4>
                            <p className="info-text">03 84 28 69 77</p>
                        </div>

                        <div className="info-block">
                            <h4 className="info-title">ADRESSE</h4>
                            <p className="info-text">8 rue de Turenne, 90300 Valdoie</p>
                        </div>

                        <div className="info-block">
                            <h4 className="info-title">HORAIRES D'OUVERTURE</h4>
                            <ul className="hours-list">
                                <li>
                                    <span className="day">Lun - Jeu</span>
                                    <span className="dots"></span>
                                    <span className="time">09:00 - 13:00 / 14:00 - 19:00</span>
                                </li>
                                <li>
                                    <span className="day">Vendredi</span>
                                    <span className="dots"></span>
                                    <span className="time">09:00 - 13:00 / 14:30 - 19:00</span>
                                </li>
                                <li>
                                    <span className="day">Samedi</span>
                                    <span className="dots"></span>
                                    <span className="time">09:00 - 19:00</span>
                                </li>
                                <li>
                                    <span className="day">Dimanche</span>
                                    <span className="dots"></span>
                                    <span className="time closed">Fermé</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Column 3: Map */}
                    <div className="footer-col footer-map">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2686.911919084795!2d6.840200576308503!3d47.66670748382503!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47923b67465bd96f%3A0x546524e14fb2c410!2sLe%20Belfortain%20Coiffure%20et%20Barbier!5e0!3m2!1sfr!2sfr!4v1773888446280!5m2!1sfr!2sfr"
                            width="100%"
                            height="100%"
                            style={{ border: 0, minHeight: 300 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade">
                        </iframe>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Le Belfortain Coiffure. Tous droits réservés.</p>
                    <p>
                        Réservation partenaire <a href="https://www.planity.com/le-belfortain-coiffure-et-barbier-90300-valdoie" target="_blank" rel="noopener noreferrer" className="link-planity">Planity</a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
