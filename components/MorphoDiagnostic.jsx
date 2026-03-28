"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight, RefreshCw } from "lucide-react";
import styles from "./MorphoDiagnostic.module.css";

const faces = [
    { id: "rond", label: "Rond", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="9" /></svg> },
    { id: "carre", label: "Carré", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="5" width="14" height="14" rx="2" /></svg> },
    { id: "ovale", label: "Ovale", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><ellipse cx="12" cy="12" rx="7" ry="10" /></svg> },
    { id: "diamant", label: "Diamant", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="12 2 22 12 12 22 2 12 12 2" /></svg> },
];

const stylesList = [
    { id: "3jours", label: "Barbe de 3 jours soignée", img: "/beards/style_3jours.png" },
    { id: "sculptee", label: "Barbe complète et sculptée", img: "/beards/style_sculptee.png" }
];

const results = {
    rond: {
        "3jours": { title: "La Barbe Courte et Carrée", desc: "Des démarcations droites et anguleuses allant des pommettes à la mâchoire pour affiner votre visage, en évitant le volume sur les joues.", img: "/beards/rond_courte_carree.png" },
        "sculptee": { title: "La Barbe Van Dyke", desc: "Un bouc plein avec une moustache séparée, idéal pour apporter des lignes anguleuses et allonger visuellement les traits de votre visage.", img: "/beards/rond_vandyke.png" }
    },
    carre: {
        "3jours": { title: "La Barbichette", desc: "Plus courte sur les côtés et dotée d'un léger volume sur le menton pour tirer pleinement parti de votre mâchoire structurée.", img: "/beards/carre_barbichette.png" },
        "sculptee": { title: "La Barbe Royale", desc: "Une moustache ancrée par un bouc qui suit les lignes nettes de vos pommettes, parfaite pour mettre en valeur votre visage carré.", img: "/beards/carre_royale.png" }
    },
    ovale: {
        "3jours": { title: "La Barbe de 3 Jours", desc: "Taillée de près, elle apporte juste ce qu'il faut de volume à la mâchoire et souligne l'équilibre naturel de votre visage.", img: "/beards/ovale_3jours.png" },
        "sculptee": { title: "La Moustache en Chevron", desc: "Osez la moustache ! Votre forme de visage permet de tout porter, alors n'hésitez pas à opter pour ce style iconique et couvrant.", img: "/beards/ovale_chevron.png" }
    },
    diamant: {
        "3jours": { title: "Les Pattes Épaisses", desc: "Parfait pour masquer la forme saillante du menton fin en élargissant visuellement le haut et le milieu du visage.", img: "/beards/diamant_pattes.png" },
        "sculptee": { title: "La Barbe Pleine", desc: "Une barbe complète apporte un maximum de volume à la mâchoire et rééquilibre les proportions de votre visage diamant.", img: "/beards/style_sculptee.png" }
    }
};

export default function MorphoDiagnostic() {
    const [step, setStep] = useState(0);
    const [faceData, setFaceData] = useState(null);
    const [styleData, setStyleData] = useState(null);

    const nextStep = () => setStep(s => s + 1);
    const reset = () => {
        setStep(0);
        setFaceData(null);
        setStyleData(null);
    };

    const containerVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, staggerChildren: 0.15, ease: "easeOut" } },
        exit: { opacity: 0, y: -20, transition: { duration: 0.4, ease: "easeIn" } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 15 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    return (
        <section className={styles.section} id="diagnostic">
            <div className={styles.container}>
                <AnimatePresence mode="wait">

                    {step === 0 && (
                        <motion.div key="intro" variants={containerVariants} initial="hidden" animate="visible" exit="exit" className={styles.intro}>
                            <motion.div variants={itemVariants} className={styles.logoWrapper}>
                                <img src="/logo.png" alt="Logo" className={styles.lionLogo} />
                            </motion.div>
                            <motion.h2 variants={itemVariants} className={styles.title}>L'Art de la Précision</motion.h2>
                            <motion.p variants={itemVariants} className={styles.subtitle}>Votre Diagnostic Morpho</motion.p>
                            <motion.button variants={itemVariants} onClick={nextStep} className={styles.btnPrimary}>
                                Commencer l'Expérience
                            </motion.button>
                        </motion.div>
                    )}

                    {step === 1 && (
                        <motion.div key="step1" variants={containerVariants} initial="hidden" animate="visible" exit="exit" className={styles.step}>
                            <motion.h3 variants={itemVariants} className={styles.stepTitle}>Quelle est la forme de votre visage ?</motion.h3>
                            <motion.div variants={itemVariants} className={styles.grid4}>
                                {faces.map((f, i) => (
                                    <motion.div
                                        whileHover={{ scale: 1.05, y: -5 }}
                                        whileTap={{ scale: 0.95 }}
                                        key={f.id}
                                        className={`${styles.card} ${faceData === f.id ? styles.cardActive : ''}`}
                                        onClick={() => { setFaceData(f.id); setTimeout(nextStep, 600); }}
                                    >
                                        <div className={styles.iconBox}>{f.icon}</div>
                                        <span className={styles.cardLabel}>{f.label}</span>
                                        <AnimatePresence>
                                            {faceData === f.id && (
                                                <motion.div
                                                    initial={{ scale: 0, opacity: 0 }}
                                                    animate={{ scale: 1, opacity: 1 }}
                                                    exit={{ scale: 0, opacity: 0 }}
                                                    className={styles.checkIcon}
                                                >
                                                    <Check size={20} />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div key="step2" variants={containerVariants} initial="hidden" animate="visible" exit="exit" className={styles.step}>
                            <motion.h3 variants={itemVariants} className={styles.stepTitle}>Quel style recherchez-vous ?</motion.h3>
                            <motion.div variants={itemVariants} className={styles.grid2}>
                                {stylesList.map((s, i) => (
                                    <motion.div
                                        whileHover={{ scale: 1.03, y: -5 }}
                                        whileTap={{ scale: 0.97 }}
                                        key={s.id}
                                        className={`${styles.imgCard} ${styleData === s.id ? styles.cardActive : ''}`}
                                        onClick={() => { setStyleData(s.id); setTimeout(nextStep, 700); }}
                                    >
                                        <div className={styles.imgWrapper}>
                                            <img src={s.img} alt={s.label} className={styles.image} />
                                            <div className={styles.imgOverlay}></div>
                                        </div>
                                        <span className={styles.imgLabel}>{s.label}</span>
                                        <AnimatePresence>
                                            {styleData === s.id && (
                                                <motion.div
                                                    initial={{ scale: 0, opacity: 0 }}
                                                    animate={{ scale: 1, opacity: 1 }}
                                                    exit={{ scale: 0, opacity: 0 }}
                                                    className={styles.checkIconImg}
                                                >
                                                    <Check size={24} />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div key="result" variants={containerVariants} initial="hidden" animate="visible" exit="exit" className={styles.resultStep}>
                            <motion.div variants={itemVariants} className={styles.resultLayout}>
                                <div className={styles.resultImageWrapper}>
                                    <img src={results[faceData]?.[styleData]?.img} alt="Résultat idéal" className={styles.resultHero} />
                                    <div className={styles.resultOverlay}></div>
                                </div>
                                <div className={styles.resultContent}>
                                    <p className={styles.resultTag}>Votre Style Idéal</p>
                                    <h3 className={styles.resultTitle}>{results[faceData]?.[styleData]?.title}</h3>
                                    <div className={styles.divider}></div>
                                    <p className={styles.resultDesc}>{results[faceData]?.[styleData]?.desc}</p>

                                    <div className={styles.resultActions}>
                                        <a href="https://www.planity.com/le-belfortain-coiffure-et-barbier-90300-valdoie" target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
                                            Prendre un RDV <ChevronRight size={18} />
                                        </a>
                                        <button onClick={reset} className={styles.btnSecondary} aria-label="Recommencer">
                                            Recommencer <RefreshCw size={18} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}

                </AnimatePresence>
            </div>
        </section>
    );
}
