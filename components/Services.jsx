import Image from "next/image";

export default function Services() {
    const categories = [


        {
            title: "Barbe",
            items: [
                { name: "Express", desc: "Taille courte (tondeuse) • 30min", price: "10 €" },
                { name: "Signature", desc: "Taille + contours lame + soin • 30min", price: "15 €" },
                { name: "Premium", desc: "Signature + serviette chaude & vapeur • 30min", price: "20 €" },
            ]
        },
        {
            title: "Coupe femme",
            items: [
                { name: "Très court", desc: "Coupe + shamp + coiffage • 30min", price: "25 €" },
                { name: "Court", desc: "Coupe + shamp + coiffage • 30min", price: "32 €" },
            ]
        },
        {
            title: "Coupe homme",
            items: [
                { name: "Cheveux courts", desc: "Sans shampooing • 30min", price: "15 €" },
                { name: "Courts + Shamp", desc: "30min", price: "18 €" },
                { name: "Mi-longs + Shamp", desc: "30min", price: "22 €" },
                { name: "Longs + Shamp", desc: "30min", price: "28 €" },
            ]
        },


        {
            title: "enfant et junior",
            items: [
                { name: "Enfant - 10ans", desc: "30min", price: "10 €" },
                { name: "Junior - 17ans", desc: "30min", price: "13 €" },
            ]
        },
    ];

    return (
        <section id="services" className="services-section">
            <div className="container-services">
                <div className="services-header text-center">
                    <span className="subtitle">LA CARTE</span>
                    <h2 className="section-title">Nos Prestations</h2>
                    <div className="divider-gold"></div>
                </div>

                <div className="services-container">
                    <div className="services-left">
                        <div className="services-image-wrapper">
                            <Image
                                src="/generated_menu.png"
                                alt="Prestations de coiffure"
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                    </div>

                    <div className="services-right">
                        {categories.map((category, index) => (
                            <div key={index} className="menu-category">
                                <h3 className="category-title">{category.title}</h3>
                                <div className="category-items">
                                    {category.items.map((item, itemIdx) => (
                                        <div key={itemIdx} className="menu-item">
                                            <div className="item-row">
                                                <h4 className="item-name">{item.name}</h4>
                                                <div className="item-dots"></div>
                                                <span className="item-price">{item.price}</span>
                                            </div>
                                            {item.desc && <p className="item-desc">{item.desc}</p>}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
