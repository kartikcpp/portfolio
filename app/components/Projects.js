import styles from './Services.module.css'; // Reuse card styles
import { Github, ExternalLink } from 'lucide-react';

export default function Projects() {
    return (
        <section id="projects" style={{ padding: '4rem 0' }}>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--stranger-red)', fontFamily: 'var(--font-serif)', marginBottom: '2rem' }}>
                Start a New Game
            </h2>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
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
                        padding: '1rem 2rem',
                        border: '2px solid var(--stranger-red)',
                        borderRadius: '4px',
                        fontSize: '1.2rem',
                        color: 'var(--stranger-red)',
                        textTransform: 'uppercase',
                        fontFamily: 'var(--font-serif)',
                        background: 'rgba(231, 29, 54, 0.1)'
                    }}
                >
                    <Github />
                    Visit GitHub Profile
                    <ExternalLink size={16} />
                </a>
            </div>
        </section>
    );
}
