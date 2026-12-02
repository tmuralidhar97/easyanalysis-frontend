
import { NavLink } from 'react-router-dom'

const navigation = [
    { label: 'Dashboard', path: '/' },
    { label: 'Sample Preparation', path: null },
    { label: 'Workflows', path: null },
    { label: 'Devices', path: '/devices' },
    { label: 'Measurements', path: null },
    { label: 'Run History', path: null },
    { label: 'Settings', path: null },
]

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <h2>easyAnalysis</h2>
                <p>Laboratory Automation</p>
            </div>

            <nav className="sidebar-nav">
                {navigation.map((item) =>
                    item.path ? (
                        <NavLink
                            key={item.label}
                            to={item.path}
                            end={item.path === '/'}
                            className={({ isActive }) =>
                                `nav-item ${isActive ? 'active' : ''}`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ) : (
                        <button
                            key={item.label}
                            className="nav-item"
                            disabled
                        >
                            {item.label}
                        </button>
                    ),
                )}
            </nav>

            <div className="sidebar-footer">
                <p>EASY PHOTONICS</p>
                <span>v0.1.0</span>
            </div>
        </aside>
    )
}

export default Sidebar
