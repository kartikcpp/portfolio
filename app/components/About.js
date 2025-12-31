import styles from './About.module.css';

export default function About({ compact }) {
    return (
        <section className={styles.section} id="about" style={compact ? { padding: 0 } : {}}>
            {!compact && <h2 className={styles.heading}>About Me</h2>}
            {compact && <div className="panel-title">About Me</div>}
            <div className={styles.content} style={compact ? { padding: 0, background: 'transparent', border: 'none', boxShadow: 'none', fontSize: '0.9rem', lineHeight: '1.4' } : {}}>
                <p>
                    I’m a <span className={styles.highlight}>freelance Deep Learning & Computer Vision engineer</span> specializing in
                    research-grade model development.
                </p>
                {!compact && (
                    <>
                        <br />
                        <p>
                            I work with clients who need <strong>more than just APIs</strong> — I build
                            <span className={styles.highlight}> from-scratch, well-understood, and scalable AI systems</span>.
                        </p>
                    </>
                )}
            </div>
        </section>
    );
}
