import styles from './Services.module.css';
import { Brain, Eye, Sparkles, Server } from 'lucide-react';

const services = [
    {
        title: "Deep Learning & AI",
        icon: Brain,
        items: [
            "Custom PyTorch models",
            "Research-oriented implementations",
            "Model optimization & experimentation"
        ]
    },
    {
        title: "Computer Vision",
        icon: Eye,
        items: [
            "Image & video processing pipelines",
            "Face swapping & generative vision",
            "Detection, segmentation, representation learning"
        ]
    },
    {
        title: "Generative AI",
        icon: Sparkles,
        items: [
            "Diffusion models (DDPM, DDIM)",
            "Image generation & fine-tuning",
            "Dataset preparation & evaluation"
        ]
    },
    {
        title: "End-to-End ML Systems",
        icon: Server,
        items: [
            "Data → Training → Deployment",
            "Reproducible, clean ML pipelines",
            "Scalable architecture"
        ]
    }
];

export default function Services() {
    return (
        <section id="services" style={{ padding: '4rem 0' }}>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--stranger-red)', fontFamily: 'var(--font-serif)', marginBottom: '2rem' }}>
                Freelance Services
            </h2>
            <div className={styles.grid}>
                {services.map((service, index) => {
                    const Icon = service.icon;
                    return (
                        <div key={index} className={styles.card}>
                            <div style={{ marginBottom: '1rem', color: 'var(--stranger-red)' }}>
                                <Icon size={32} />
                            </div>
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                            <ul className={styles.list}>
                                {service.items.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
