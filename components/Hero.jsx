import Image from "next/image";

export default function Hero() {
    return (
        <section className="hero-section">
            <div className="hero-bg">
                <Image
                    src="/hero-bg2.png"
                    alt="Intérieur du salon de coiffure premium"
                    fill
                    priority
                    className="hero-image"
                />
                <div className="hero-overlay"></div>
            </div>

            <div className="hero-container hero-content">
                <h1 className="hero-title">
                    <span className="subtitle">SALON DE COIFFURE PRESTIGE</span>

                    L'Art de l'Excellence <br className="desktop-br" />à Belfort
                </h1>
                <div className="hero-actions">
                    <a href="https://www.planity.com/le-belfortain-coiffure-et-barbier-90300-valdoie" target="_blank" rel="noopener noreferrer" className="btn-primary btn-large">
                        Réserver sur Planity
                    </a>
                </div>
            </div>
        </section>
    );
}
