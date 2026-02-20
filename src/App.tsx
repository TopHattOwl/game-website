import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AboutPage from './pages/About/AboutPage';
import ScreenshotsPage from './pages/Screenshots/ScreenshotsPage';
import PlayDemoPage from './pages/PlayDemo/PlayDemoPage';
import DevlogPage from './pages/Devlog/DevlogPage';


export default function App() {
    return (
        <Router>
            <Routes>
                {/* MainLayout wraps all child routes */}
                <Route path="/" element={<MainLayout />}>

                    {/* def route */}
                    <Route index element={<AboutPage />} />

                    {/* navbar routes */}
                    <Route path="about" element={<AboutPage />} />
                    <Route path="screenshots" element={<ScreenshotsPage />} />
                    <Route path="play" element={<PlayDemoPage />} />
                    <Route path="devlog" element={<DevlogPage />} />
                    
                    {/* catch errors */}
                    <Route path="*" element={<div>Path not found: {window.location.pathname}</div>} />
                </Route>
            </Routes>
        </Router>
    );
}