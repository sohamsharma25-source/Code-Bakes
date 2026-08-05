import Topbar from './Topbar.jsx'
import Sidebar from './Sidebar.jsx'

export default function Layout({ children }) {
    return (
        <div style={styles.root}>
            <Topbar />
            <div style={styles.body}>
                <Sidebar />
                <main style={styles.main}>{children}</main>
            </div>
        </div>
    )
}

const styles = {
    root: {
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
    },
    body: {
        display: 'flex',
        flex: 1,
        minHeight: 0,
    },
    main: {
        flex: 1,
        overflow: 'auto',
        padding: '32px',
    },
}