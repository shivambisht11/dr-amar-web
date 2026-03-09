import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope, FaClock } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-primary relative overflow-hidden text-white">
            {/* Background Pattern Map/Dots */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

            {/* Animated blob background */}
            <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-500/30 blur-3xl mix-blend-overlay -z-0"></div>

            <div className="container-custom relative z-10">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

                    {/* Header & Description */}
                    <div className="w-full lg:w-1/2">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white text-shadow-sm">Ready to book a consultation?</h2>
                        <div className="w-20 h-1 bg-cyan-400 mb-8 rounded-full"></div>

                        <p className="text-blue-50 text-xl leading-relaxed mb-10 opacity-90 font-light">
                            Don't let skin issues affect your confidence. Get in touch with Dr. Amar today for expert diagnosis and personalized care.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-xl flex-shrink-0 text-cyan-200">
                                    <FaPhoneAlt />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-200 text-sm tracking-wide uppercase">Call for Appointment</h3>
                                    <a href="tel:+918057570988" className="text-2xl font-bold hover:text-cyan-200 transition-colors block mt-1">+91 80575 70988</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-xl flex-shrink-0 text-cyan-200">
                                    <FaMapMarkerAlt />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-200 text-sm tracking-wide uppercase">Clinic Address</h3>
                                    <p className="text-lg font-medium mt-1 leading-snug">
                                        Batra Hospital, Melaghat Road<br />
                                        Khatima, Uttarakhand
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Cards */}
                    <div className="w-full lg:w-1/2 flex items-center">
                        <div className="bg-white rounded-2xl p-6 md:p-10 shadow-2xl w-full">
                            <h3 className="text-2xl font-bold text-dark mb-6 text-center">Fast Ways to Reach Us</h3>

                            <a
                                href="tel:+918057570988"
                                className="flex items-center gap-4 bg-lightBlue/50 hover:bg-blue-100 p-4 md:p-5 rounded-xl border border-blue-100 transition-all duration-300 group mb-4 text-dark hover:text-primary"
                            >
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-xl text-primary group-hover:scale-110 transition-transform">
                                    <FaPhoneAlt />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Call Clinic Directly</h4>
                                    <p className="text-gray-500 text-sm">Talk to our receptionist</p>
                                </div>
                            </a>

                            <a
                                href="https://maps.google.com/?q=Batra+Hospital+Khatima+Uttarakhand"
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-4 bg-accent/50 hover:bg-gray-100 p-4 md:p-5 rounded-xl border border-gray-200 transition-all duration-300 group text-dark hover:text-primary"
                            >
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-xl text-primary group-hover:scale-110 transition-transform">
                                    <FaMapMarkerAlt />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Navigate via Maps</h4>
                                    <p className="text-gray-500 text-sm">Open Google Maps</p>
                                </div>
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
