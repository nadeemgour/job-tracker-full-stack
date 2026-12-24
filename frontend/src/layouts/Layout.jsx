import Navbar from '../components/Navbar';

function Layout({ children, className}) {
    return (
        <>
            <Navbar />
            <main className={className}>
                {children}
            </main>
        </>
    );
}

export default Layout;