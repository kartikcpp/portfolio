export default function Contact() {
    return (
        <footer style={{
            padding: '4rem 0',
            textAlign: 'center',
            borderTop: '1px solid #333',
            marginTop: '4rem'
        }}>
            <h2 style={{ fontSize: '2rem', color: 'var(--stranger-red)', fontFamily: 'var(--font-serif)', marginBottom: '1rem' }}>
                Send Transmission
            </h2>
            <p style={{ marginBottom: '2rem', fontSize: '1.2rem' }}>
                Ready to build something strange?
            </p>
            <a
                href="https://github.com/kartikcpp"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                    fontSize: '1.5rem',
                    color: '#fff',
                    textDecoration: 'underline',
                    textDecorationColor: 'var(--stranger-red)',
                    textUnderlineOffset: '5px'
                }}
            >
                Contact me via GitHub DM
            </a>
            <div style={{ marginTop: '3rem', opacity: 0.5, fontSize: '0.9rem' }}>
                © {new Date().getFullYear()} Kartik Saini. Designed in the Upside Down.
            </div>
        </footer>
    );
}
