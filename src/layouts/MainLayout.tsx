
import type { ReactNode } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

interface MainLayoutProps {
    children: ReactNode
}

function MainLayout({ children }: MainLayoutProps) {
    return (
        <div className="main-layout">
            <Sidebar />

            <div className="main-content">
                <Header />

                <main className="page-content">
                    {children}
                </main>
            </div>
        </div>
    )
}

export default MainLayout
