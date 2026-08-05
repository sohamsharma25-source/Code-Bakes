export default function EditorPage() {
    return (
        <div>
            <h1 style={styles.title}>Editor</h1>
            <p style={styles.subtitle}>Monaco editor and execution console will live here.</p>
            <div style={styles.panel}>
                <div style={styles.panelHeader}>main.py</div>
                <div style={styles.panelBody}>// Editor coming in the next milestone</div>
            </div>
        </div>
    )
}

const styles = {
    title: { fontFamily: 'var(--font-display)', fontSize: '20px', marginBottom: '6px' },
    subtitle: { color: 'var(--text-muted)', marginBottom: '24px' },
    panel: {
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        overflow: 'hidden',
    },
    panelHeader: {
        padding: '8px 14px',
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
        fontFamily: 'var(--font-display)',
        fontSize: '12px',
        color: 'var(--text-muted)',
    },
    panelBody: {
        padding: '20px',
        fontFamily: 'var(--font-display)',
        fontSize: '13px',
        color: 'var(--text-muted)',
        minHeight: '240px',
    },
}