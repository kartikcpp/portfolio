import styles from './Services.module.css';
import { Brain, Eye, Sparkles, Server } from 'lucide-react';

const services = [
    {
        title: "Deep Learning Foundations",
        icon: Brain,
        items: [
            "Optimization (SGD, AdamW) & Loss Landscape",
            "Backpropagation & Neural Network Dynamics",
            "Regularization & Batch/Layer Normalization"
        ]
    },
    {
        title: "Advanced Vision Architectures",
        icon: Eye,
        items: [
            "CNNs (ResNet, EfficientNet) & Vision Transformers (ViT)",
            "Object Detection (YOLO, Faster R-CNN, DETR)",
            "Semantic & Instance Segmentation"
        ]
    },
    {
        title: "Generative & Self-Supervised",
        icon: Sparkles,
        items: [
            "Generative Models (VAEs, GANs, Diffusion)",
            "Self-Supervised Learning (DINO, MAE, SimCLR)",
            "Variational Inference (ELBO) & Latent Dynamics"
        ]
    },
    {
        title: "Production ML Systems",
        icon: Server,
        items: [
            "Model Scaling, Pruning & Distillation",
            "Efficient Training Pipelines (PyTorch Lightning)",
            "Deployment (ONNX, TensorRT, Docker)"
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
