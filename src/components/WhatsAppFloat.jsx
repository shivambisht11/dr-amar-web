import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppFloat = () => {
    return (
        <a
            href="https://wa.me/918057570988"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full flex items-center justify-center text-3xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-110 group"
            aria-label="Chat on WhatsApp"
        >
            <FaWhatsapp className="relative z-10" />

            {/* Pulse effect rings */}
            <span className="absolute inset-0 rounded-full border-2 border-green-500 opacity-50 animate-ping group-hover:animate-none"></span>
        </a>
    );
};

export default WhatsAppFloat;
