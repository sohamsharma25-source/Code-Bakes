export default function Login() {
    return (
        <div style={styles.wrap}>
            <div style={styles.card}>
                <div style={styles.logo}>codelearn<span className="cursor-blink" style={styles.cursor}>&nbsp;</span></div>
                <p style={styles.subtitle}>Log in to save your work and track progress.</p>
                <form style={styles.form} onSubmit={(e) => e.preventDefault()}>
                    <input style={styles.input} type="email" placeholder="Email" />
                    <input style={styles.input} type="password" placeholder="Password" />
                    <button style={styles.button} type="submit">Log in</button>
                </form>
            </div>
        </div>
    )
}

const styles = {
    wrap: {
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg)',
    },
    card: {
        width: '320px',
        padding: '32px',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        background: 'var(--surface)',
    },
    logo: {
        fontFamily: 'var(--font-display)',
        fontSize: '18px',
        fontWeight: 600,
        marginBottom: '8px',
    },
    cursor: { height: '16px' },
    subtitle: { color: 'var(--text-muted)', fontSize: '13px', marginBottom: '24px' },
    form: { display: 'flex', flexDirection: 'column', gap: '10px' },
    input: {
        background: 'var(--bg)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '10px 12px',
        color: 'var(--text-primary)',
        fontSize: '13px',
    },
    button: {
        marginTop: '8px',
        background: 'var(--accent)',
        color: 'var(--bg)',
        border: 'none',
        borderRadius: 'var(--radius)',
        padding: '10px 12px',
        fontSize: '13px',
        fontWeight: 600,
    },
}