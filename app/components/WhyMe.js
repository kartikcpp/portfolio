import { CheckCircle } from 'lucide-react';
import styles from './About.module.css'; // Reusing About styles for consistency

export default function WhyMe() {
    const reasons = [
        "Research-level understanding",
        "Clean, production-ready code",
        "Strong math & fundamentals",
        "Honest feasibility assessment"
    ];

    return (
        <section id="why-me" style={{ padding: '4rem 0' }}>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--stranger-red)', fontFamily: 'var(--font-serif)', marginBottom: '2rem' }}>
                Why Clients Choose Me
            </h2>
            <div className={styles.content} style={{ maxWidth: '600px', margin: '0 auto' }}>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {reasons.map((reason, index) => (
                        <li key={index} style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', fontSize: '1.2rem' }}>
                            <CheckCircle color="var(--stranger-red)" size={24} style={{ marginRight: '1rem' }} />
                            {reason}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
