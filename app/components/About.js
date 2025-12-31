import styles from './About.module.css';

export default function About() {
    return (
        <section className={styles.section} id="about">
            <h2 className={styles.heading}>About Me</h2>
            <div className={styles.content}>
                <p>
                    I’m a <span className={styles.highlight}>freelance Deep Learning & Computer Vision engineer</span> specializing in
                    research-grade model development, custom AI pipelines, and PyTorch-based implementations.
                </p>
                <br />
                <p>
                    I work with clients who need <strong>more than just APIs</strong> — I build
                    <span className={styles.highlight}> from-scratch, well-understood, and scalable AI systems</span>.
                </p>
            </div>
        </section>
    );
}
