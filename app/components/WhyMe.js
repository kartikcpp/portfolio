import { CheckCircle } from 'lucide-react';
import styles from './About.module.css'; // Reusing About styles for consistency

export default function WhyMe({ compact }) {
    const reasons = [
        "Research-level understanding",
        "Clean, production-ready code",
        "Strong math & fundamentals",
        "Honest feasibility assessment"
    ];

    return (
        <section id="why-me" style={compact ? { padding: 0 } : { padding: '4rem 0' }}>
            {!compact && <h2 style={{ fontSize: '2.5rem', color: 'var(--stranger-red)', fontFamily: 'var(--font-serif)', marginBottom: '2rem' }}>
                Why Clients Choose Me
            </h2>}
            {compact && <div className="panel-title">Why Me</div>}
            <div className={styles.content} style={compact ? { maxWidth: '100%', padding: 0, background: 'transparent', border: 'none', boxShadow: 'none' } : { maxWidth: '600px', margin: '0 auto' }}>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {reasons.slice(0, compact ? 3 : 4).map((reason, index) => (
                        <li key={index} style={{ marginBottom: compact ? '0.5rem' : '1rem', display: 'flex', alignItems: 'center', fontSize: compact ? '0.9rem' : '1.2rem' }}>
                            <CheckCircle color="var(--stranger-red)" size={compact ? 16 : 24} style={{ marginRight: compact ? '0.5rem' : '1rem' }} />
                            {reason}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
