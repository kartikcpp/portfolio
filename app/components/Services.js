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

export default function Services({ compact }) {
    return (
        <section id="services" style={compact ? { padding: 0 } : { padding: '4rem 0' }}>
            {!compact && <h2 style={{ fontSize: '2.5rem', color: 'var(--stranger-red)', fontFamily: 'var(--font-serif)', marginBottom: '2rem' }}>
                Freelance Services
            </h2>}
            {compact && <div className="panel-title">Freelance Services</div>}
            <div className={styles.grid} style={compact ? { padding: 0, gap: '0.5rem', gridTemplateColumns: 'minmax(200px, 1fr)' } : {}}>
                {services.map((service, index) => {
                    const Icon = service.icon;
                    return (
                        <div key={index} className={styles.card} style={compact ? { padding: '0.8rem' } : {}}>
                            <div style={compact ? { marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--stranger-red)' } : { marginBottom: '1rem', color: 'var(--stranger-red)' }}>
                                <Icon size={compact ? 20 : 32} />
                                {compact && <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem' }}>{service.title}</span>}
                            </div>
                            {!compact && <h3 className={styles.cardTitle}>{service.title}</h3>}
                            <ul className={styles.list}>
                                {service.items.slice(0, compact ? 2 : 3).map((item, i) => (
                                    <li key={i} style={compact ? { fontSize: '0.85rem', marginBottom: '0.2rem' } : {}}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
