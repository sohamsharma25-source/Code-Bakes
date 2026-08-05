import { NavLink } from 'react-router-dom'

const NAV_ITEMS = [
    { line: '01', label: 'Editor', to: '/editor' },
    { line: '02', label: 'Visualizer', to: '/visualizer' },
    { line: '03', label: 'Dashboard', to: '/dashboard' },
]

export default function Sidebar() {
    return (
        <aside style={styles.sidebar}>
            <nav style={styles.nav}>
                {NAV_ITEMS.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        style={({ isActive }) => ({
                            ...styles.navItem,
                            ...(isActive ? styles.navItemActive : {}),
                        })}
                    >
                        <span style={styles.lineNumber}>{item.line}</span>
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    )
}

const styles = {
    sidebar: {
        width: 'var(--sidebar-width)',
        height: '100%',
        background: 'var(--surface)',
        borderRight: '1px solid var(--border)',
        flexShrink: 0,
    },
    nav: {
        display: 'flex',
        flexDirection: 'column',
        padding: '16px 0',
    },
    navItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '10px 20px',
        color: 'var(--text-muted)',
        fontSize: '13px',
        borderLeft: '2px solid transparent',
        transition: 'background 0.12s ease, color 0.12s ease',
    },
    navItemActive: {
        color: 'var(--text-primary)',
        background: 'var(--accent-dim)',
        borderLeft: '2px solid var(--accent)',
    },
    lineNumber: {
        fontFamily: 'var(--font-display)',
        fontSize: '12px',
        color: 'var(--text-muted)',
        opacity: 0.6,
        width: '18px',
    },
}