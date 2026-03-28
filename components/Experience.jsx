import Image from "next/image";

export default function Experience() {
    return (
        <section id="experience" className="experience-section">
            <div className="container experience-container">
                <div className="experience-image-wrapper">
                    <Image
                        src="/hot_towel.png"
                        alt="Rituel Serviette Chaude & Vapeur"
                        fill
                        className="experience-image"
                    />
                </div>
                <div className="experience-content">
                    <h2 className="section-title text-left">Le Rituel Serviette Chaude & Vapeur</h2>
                    <div className="divider-gold left"></div>
                    <p className="experience-text">
                        Oubliez le stress du quotidien. Notre rituel de rasage et de soin de la barbe
                        intègre l'utilisation de serviettes chaudes et de vapeur relaxante.
                    </p>
                    <ul className="experience-list">
                        <li><span>✓</span> Ouverture des pores pour un rasage ultra-doux</li>
                        <li><span>✓</span> Hydratation intense de la peau et du poil</li>
                        <li><span>✓</span> Relaxation profonde et instantanée</li>
                    </ul>
                    <a href="https://www.planity.com/le-belfortain-coiffure-et-barbier-90300-valdoie" target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
                        Découvrir nos soins
                    </a>
                </div>
            </div>
        </section>
    );
}
