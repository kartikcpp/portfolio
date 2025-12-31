import styles from './Hero.module.css';

export default function Hero({ compact }) {
    return (
        <section className={`${styles.hero} ${compact ? styles.compact : ''}`}>
            <div className={styles.titleWrapper}>
                <h1 className={`${styles.title} stranger-title`} style={compact ? { fontSize: '2.5rem', marginBottom: '0.5rem' } : {}}>
                    KARTIK SAINI
                </h1>
                <div className="stranger-glow" style={{
                    marginTop: compact ? '-5px' : '-10px',
                    fontSize: compact ? '1rem' : '1.5rem',
                    fontFamily: 'var(--font-serif)'
                }}>
                    THE DEEP LEARNING SAGA
                </div>
            </div>

            {!compact && (
                <div className={styles.typingContainer}>
                    <div className={styles.typing}>
                        Deep Learning Engineer | Computer Vision | PyTorch Research
                    </div>
                </div>
            )}

        </section>
    );
}
