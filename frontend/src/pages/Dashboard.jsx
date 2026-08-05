export default function Dashboard() {
    return (
        <div>
            <h1 style={styles.title}>Dashboard</h1>
            <p style={styles.subtitle}>Your saved snippets and execution history will show up here.</p>
            <div style={styles.empty}>
                <p style={styles.emptyText}>No snippets yet.</p>
                <p style={styles.emptyHint}>Run something in the editor to see it appear here.</p>
            </div>
        </div>
    )
}

const styles = {
    title: { fontFamily: 'var(--font-display)', fontSize: '20px', marginBottom: '6px' },
    subtitle: { color: 'var(--text-muted)', marginBottom: '24px' },
    empty: {
        border: '1px dashed var(--border)',
        borderRadius: 'var(--radius)',
        padding: '48px 20px',
        textAlign: 'center',
    },
    emptyText: { fontSize: '14px', marginBottom: '6px' },
    emptyHint: { fontSize: '13px', color: 'var(--text-muted)' },
}