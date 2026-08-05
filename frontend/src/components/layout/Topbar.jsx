export default function Topbar() {
    return (
        <header style={styles.topbar}>
            <div style={styles.logo}>
                codelearn<span className="cursor-blink" style={styles.cursor}>&nbsp;</span>
            </div>
            <div style={styles.right}>
                <button style={styles.loginBtn}>Log in</button>
            </div>
        </header>
    )
}

const styles = {
    topbar: {
        height: 'var(--topbar-height)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg)',
        flexShrink: 0,
    },
    logo: {
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        fontSize: '15px',
        color: 'var(--text-primary)',
        display: 'flex',
        alignItems: 'center',
    },
    cursor: {
        height: '16px',
    },
    right: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    loginBtn: {
        background: 'transparent',
        border: '1px solid var(--border)',
        color: 'var(--text-primary)',
        fontFamily: 'var(--font-body)',
        fontSize: '13px',
        padding: '6px 14px',
        borderRadius: 'var(--radius)',
    },
}