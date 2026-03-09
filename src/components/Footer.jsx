import { Link } from 'react-scroll';
import { FaPhoneAlt, FaMapMarkerAlt, FaHeart, FaStethoscope } from 'react-icons/fa';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-dark text-white pt-16 pb-8 border-t-[8px] border-primary">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

                    {/* Brand Col */}
                    <div className="lg:col-span-2 pr-0 lg:pr-10">
                        <Link
                            to="home"
                            smooth={true}
                            duration={500}
                            className="flex items-center gap-2 cursor-pointer text-2xl font-bold text-white mb-4"
                        >
                            <FaStethoscope className="text-3xl text-primary" />
                            <span>Dr. Amar <span className="text-gray-400 font-light text-xl">| Dermatologist</span></span>
                        </Link>
                        <p className="text-gray-400 leading-relaxed max-w-md">
                            Experienced Dermatologist & Skin Specialist providing comprehensive ethical care for a wide range of dermatological conditions in Khatima.
                        </p>
                    </div>

                    {/* Quick Links Col */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 relative inline-block pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-1 after:bg-primary">
                            Quick Links
                        </h3>
                        <ul className="space-y-3">
                            {['Home', 'About', 'Services', 'Clinic'].map((item) => (
                                <li key={item}>
                                    <Link
                                        to={item.toLowerCase()}
                                        smooth={true}
                                        duration={500}
                                        className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-transform cursor-pointer"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Col */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 relative inline-block pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-1 after:bg-primary">
                            Contact Us
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <FaPhoneAlt className="text-primary mt-1 flex-shrink-0" />
                                <a href="tel:+918057570988" className="text-gray-400 hover:text-white transition-colors">
                                    +91 80575 70988
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <FaMapMarkerAlt className="text-primary mt-1 flex-shrink-0" />
                                <span className="text-gray-400">
                                    Batra Hospital,<br />
                                    Khatima, Uttarakhand
                                </span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Copyright */}
                <div className="pt-8 border-t border-gray-800 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        &copy; {currentYear} Dr. Amar Dermatologist Clinic. All Rights Reserved.
                    </p>
                    <p className="text-gray-600 text-xs flex items-center gap-1">
                        Made with <FaHeart className="text-red-500" /> for healthcare
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
