import Link from 'next/link';
import styles from './Nav.module.css';

export default function Nav() {
    return (
        <nav className={styles.nav}>
            <Link href="#about" className={styles.link}>About</Link>
            <Link href="#services" className={styles.link}>Services</Link>
            <Link href="#projects" className={styles.link}>Projects</Link>
            <Link href="#why-me" className={styles.link}>Why Me</Link>
        </nav>
    );
}
