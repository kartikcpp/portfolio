export default function Contact({ compact }) {
    return (
        <footer style={compact ? { padding: 0, marginTop: 'auto', textAlign: 'left', borderTop: 'none' } : {
            padding: '4rem 0',
            textAlign: 'center',
            borderTop: '1px solid #333',
            marginTop: '4rem'
        }}>
            {!compact && <h2 style={{ fontSize: '2rem', color: 'var(--stranger-red)', fontFamily: 'var(--font-serif)', marginBottom: '1rem' }}>
                Send Transmission
            </h2>}
            {compact && <div className="panel-title" style={{ marginTop: '1rem' }}>Comm Link</div>}
            <p style={compact ? { display: 'none' } : { marginBottom: '2rem', fontSize: '1.2rem' }}>
                Ready to build something strange?
            </p>
            <a
                href="https://github.com/kartikcpp"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                    fontSize: compact ? '1rem' : '1.5rem',
                    color: '#fff',
                    textDecoration: 'underline',
                    textDecorationColor: 'var(--stranger-red)',
                    textUnderlineOffset: '5px'
                }}
            >
                DM on GitHub
            </a>
            <div style={compact ? { marginTop: '0.5rem', opacity: 0.5, fontSize: '0.7rem' } : { marginTop: '3rem', opacity: 0.5, fontSize: '0.9rem' }}>
                © {new Date().getFullYear()} Kartik Saini. Upside Down.
            </div>
        </footer>
    );
}
