const ALGORITHMS = [
    { name: 'Bubble Sort', complexity: 'O(n²)' },
    { name: 'Selection Sort', complexity: 'O(n²)' },
    { name: 'Insertion Sort', complexity: 'O(n²)' },
    { name: 'Merge Sort', complexity: 'O(n log n)' },
    { name: 'Quick Sort', complexity: 'O(n log n)' },
    { name: 'Linear Search', complexity: 'O(n)' },
    { name: 'Binary Search', complexity: 'O(log n)' },
]

export default function VisualizerPage() {
    return (
        <div>
            <h1 style={styles.title}>Visualizer</h1>
            <p style={styles.subtitle}>Pick an algorithm to see it animate step by step.</p>
            <div style={styles.grid}>
                {ALGORITHMS.map((a) => (
                    <div key={a.name} style={styles.card}>
                        <div style={styles.cardName}>{a.name}</div>
                        <div style={styles.cardComplexity}>{a.complexity}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}

const styles = {
    title: { fontFamily: 'var(--font-display)', fontSize: '20px', marginBottom: '6px' },
    subtitle: { color: 'var(--text-muted)', marginBottom: '24px' },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
        gap: '12px',
    },
    card: {
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '16px',
        background: 'var(--surface)',
    },
    cardName: { fontSize: '14px', marginBottom: '6px' },
    cardComplexity: {
        fontFamily: 'var(--font-display)',
        fontSize: '12px',
        color: 'var(--accent)',
    },
}