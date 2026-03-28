import Image from "next/image";

export default function Gallery() {
    const images = [
        { src: "/gallery/gallery_1_1773872187607.png", alt: "Siège de barbier vintage", class: "item-1" },
        { src: "/gallery/gallery_2_1773872202603.png", alt: "Outils de barbier", class: "item-2" },
        { src: "/gallery/gallery_3_1773872215412.png", alt: "Coupe de cheveux homme", class: "item-3" },
        { src: "/gallery/gallery_4_1773872232474.png", alt: "Tondeuse et dégradé", class: "item-4" },
        { src: "/gallery/gallery_5_1773872247046.png", alt: "Soin serviette chaude", class: "item-5" },
        { src: "/gallery/gallery_6_1773872262164.png", alt: "Dégradé à blanc", class: "item-6" },
        { src: "/gallery/gallery_7_1773872275610.png", alt: "Préparation avec cape", class: "item-7" },
        { src: "/gallery/gallery_8_1773872292736.png", alt: "Taille de barbe", class: "item-8" }
    ];

    return (
        <section id="galerie" className="gallery-section">
            <div className="container text-center">
                <h2 className="section-title">Notre Savoir-Faire en Images</h2>
                <div className="divider-gold"></div>

                <div className="gallery-grid">
                    {images.map((img, index) => (
                        <div key={index} className={`gallery-item ${img.class}`}>
                            <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                className="gallery-image"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
