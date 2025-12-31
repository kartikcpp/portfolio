import styles from './Services.module.css'; // Reuse card styles
import { Github, ExternalLink } from 'lucide-react';

export default function Projects({ compact }) {
    return (
        <section id="projects" style={compact ? { padding: 0 } : { padding: '4rem 0' }}>
            {!compact && <h2 style={{ fontSize: '2.5rem', color: 'var(--stranger-red)', fontFamily: 'var(--font-serif)', marginBottom: '2rem' }}>
                Start a New Game
            </h2>}
            {compact && <div className="panel-title">Mission Log</div>}
            <div style={compact ? { textAlign: 'left' } : { textAlign: 'center', marginBottom: '2rem' }}>
                <p style={{ fontSize: compact ? '0.9rem' : '1.2rem', marginBottom: compact ? '1rem' : '2rem' }}>
                    Explore my open-source projects and research implementations.
                </p>
                <a
                    href="https://github.com/kartikcpp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="stranger-glow"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: compact ? '0.5rem 1rem' : '1rem 2rem',
                        border: '2px solid var(--stranger-red)',
                        borderRadius: '4px',
                        fontSize: compact ? '0.9rem' : '1.2rem',
                        color: 'var(--stranger-red)',
                        textTransform: 'uppercase',
                        fontFamily: 'var(--font-serif)',
                        background: 'rgba(231, 29, 54, 0.1)'
                    }}
                >
                    <Github size={compact ? 16 : 24} />
                    {compact ? "GitHub" : "Visit GitHub Profile"}
                    <ExternalLink size={compact ? 12 : 16} />
                </a>
            </div>
        </section>
    );
}
