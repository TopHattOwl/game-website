import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function MainLayout() {
    return (
        <div className="min-h-screen flex flex-col bg-gray-900 text-white">
            <Navbar />
            <main className="flex-grow container mx-auto p-4">
                <Outlet /> {/* Outlet loads in the selected page, based on Route's element in App.tsx*/}
            </main>
            <footer className="py-4 text-center">
                © {new Date().getFullYear()} Game Studio
            </footer>
        </div>
    );
}