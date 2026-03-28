export default function Contact() {
    return (
        <section id="contact" className="contact-section">
            <div className="container text-center">
                <h2 className="section-title">Nous Trouver</h2>
                <div className="divider-gold"></div>
                <p className="contact-info">
                    <strong>Le Belfortain Coiffure</strong><br />
                    Centre-ville de Belfort (90000)<br />
                    <em>Sur RDV uniquement</em>
                </p>

                <div className="map-container">
                    {/* Stylized placeholder for the map */}
                    <div className="map-placeholder">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                        <p className="mt-4 text-white">Carte Google Maps Interactive</p>
                    </div>
                </div>

                <a href="https://www.planity.com/le-belfortain-coiffure-et-barbier-90300-valdoie" target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
                    Prendre RDV maintenant
                </a>
            </div>
        </section>
    );
}
