import { NavLink } from 'react-router-dom';

const Navbar = () => {
    const navLinks = [
        { path: "/about", label: "About" },
        { path: "/screenshots", label: "Screenshots" },
        { path: "/play", label: "Play Demo" },
        { path: "/devlog", label: "Devlog" },
    ];

    return (
        <nav className="bg-gray-800 p-4">
            <div className="container mx-auto flex justify-between">
                <div className="text-xl font-bold">Game Title</div>
                <ul className="flex space-x-6">
                    {navLinks.map((link) => (
                        <li key={link.path}>
                            <NavLink 
                                to={link.path}
                                className={({ isActive }) => 
                                `hover:text-game-accent transition-colors ${isActive ? 'text-game-primary font-extrabold' : 'text-gray-300'}`
                                }
                            >
                                {link.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;