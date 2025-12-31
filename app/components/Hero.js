import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.titleWrapper}>
                <h1 className={`${styles.title} stranger-title`}>
                    KARTIK SAINI
                </h1>
                <div className="stranger-glow" style={{ marginTop: '-10px', fontSize: '1.5rem', fontFamily: 'var(--font-serif)' }}>
                    THE DEEP LEARNING SAGA
                </div>
            </div>

            <div className={styles.typingContainer}>
                <div className={styles.typing}>
                    Deep Learning Engineer | Computer Vision | PyTorch Research
                </div>
            </div>

        </section>
    );
}
