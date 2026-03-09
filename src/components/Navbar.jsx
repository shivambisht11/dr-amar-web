import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FaBars, FaTimes, FaStethoscope } from 'react-icons/fa';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    const navLinks = [
        { name: 'Home', to: 'home' },
        { name: 'About', to: 'about' },
        { name: 'Services', to: 'services' },
        { name: 'Clinic', to: 'clinic' },
        { name: 'Reviews', to: 'reviews' },
        { name: 'Contact', to: 'contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-white/90 backdrop-blur-md py-4'}`}>
            <div className="container-custom flex justify-between items-center">
                {/* Logo */}
                <Link
                    to="home"
                    smooth={true}
                    duration={500}
                    className="flex items-center gap-2 cursor-pointer text-2xl font-bold text-primary"
                >
                    <FaStethoscope className="text-3xl" />
                    <span>Dr. Amar <span className="text-dark font-medium text-lg hidden sm:inline-block">| Skin Clinic</span></span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    <ul className="flex space-x-6">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    to={link.to}
                                    spy={true}
                                    smooth={true}
                                    offset={-70}
                                    duration={500}
                                    className="cursor-pointer text-gray-600 hover:text-primary font-medium transition-colors"
                                    activeClass="text-primary font-semibold"
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <a href="tel:+918057570988" className="btn btn-primary text-sm px-4 py-2">
                        Call Now
                    </a>
                </div>

                {/* Mobile menu button */}
                <div className="md:hidden flex items-center">
                    <button onClick={toggleMenu} className="text-primary focus:outline-none text-2xl">
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden absolute w-full bg-white shadow-lg transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[400px] py-4' : 'max-h-0 overflow-hidden py-0'}`}>
                <ul className="flex flex-col space-y-4 px-6 text-center">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link
                                to={link.to}
                                spy={true}
                                smooth={true}
                                offset={-70}
                                duration={500}
                                onClick={closeMenu}
                                className="block cursor-pointer text-gray-700 hover:text-primary font-medium text-lg py-2 border-b border-gray-100"
                                activeClass="text-primary font-bold"
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                    <li className="pt-2">
                        <a href="tel:+918057570988" className="btn btn-primary w-full justify-center">
                            Call: +91 80575 70988
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
