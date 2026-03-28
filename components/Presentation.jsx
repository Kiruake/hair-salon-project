import Image from "next/image";

export default function Presentation() {
    return (
        <section id="presentation" className="presentation-section">
            <div className="container">
                {/* TOP LAYOUT: Text Left, Staggered Images Right */}
                <div className="presentation-top">
                    <div className="presentation-content">
                        <span className="subtitle">DEPUIS 2026</span>
                        <h2 className="section-title text-left">Le Belfortain Coiffure</h2>
                        <div className="divider-gold left"></div>
                        <p className="presentation-text">
                            Bienvenue au Belfortain Coiffure, où chaque détail a été pensé pour vous offrir
                            une expérience de soin ultime. Plus qu'un simple salon, c'est un club privé
                            dédié à l'élégance masculine. Nous allions cadre moderne, précision technique
                            et respect de votre morphologie pour un résultat sur-mesure.
                        </p>

                        <p className="presentation-text">
                            Précision chirurgicale et expertise du cheveu pour une coupe adaptée à votre
                            style, votre personnalité et la forme de votre visage.
                        </p>

                        <ul className="presentation-list">
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                                Barbier professionnel et certifié
                            </li>
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                                Des produits de qualité pour vous sublimer
                            </li>
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                                La satisfaction client est notre priorité
                            </li>
                        </ul>
                    </div>

                    <div className="presentation-images">
                        <div className="image-box image-1">
                            <Image
                                src="/generated_service_2.png"
                                alt="Barbier effectuant un soin aux serviettes chaudes"
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                        <div className="image-box image-2">
                            <Image
                                src="/generated_service_1.png"
                                alt="Intérieur du salon durant une coupe"
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                    </div>
                </div>

                {/* BOTTOM LAYOUT: Features Grid */}
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="icon-wrapper">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><line x1="20" y1="4" x2="8.12" y2="15.88" /><line x1="14.47" y1="14.48" x2="20" y2="20" /><line x1="8.12" y1="8.12" x2="12" y2="12" /></svg>
                        </div>
                        <div className="feature-content">
                            <h3>Précision</h3>
                            <p>Une coupe ajustée au millimètre, en harmonie avec votre style.</p>
                        </div>
                    </div>

                    <div className="feature-card">
                        <div className="icon-wrapper">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><path d="M9 9h.01" /><path d="M15 9h.01" /></svg>
                        </div>
                        <div className="feature-content">
                            <h3>Morphologie</h3>
                            <p>Une étude de votre visage pour un rendu qui vous met en valeur.</p>
                        </div>
                    </div>

                    <div className="feature-card">
                        <div className="icon-wrapper">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" /></svg>
                        </div>
                        <div className="feature-content">
                            <h3>Bien-être</h3>
                            <p>Des soins relaxants, pour ressortir apaisé et confiant.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
