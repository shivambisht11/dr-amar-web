import { FaStar, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';

const Hero = () => {
    return (
        <section id="home" className="relative pt-28 pb-16 md:pt-48 md:pb-32 lg:min-h-screen flex items-center bg-lightBlue/30 overflow-hidden">
            {/* Background graphic elements */}
            <div className="absolute top-0 right-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl"></div>
                <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-blue-300/10 blur-3xl"></div>
            </div>

            <div className="container-custom relative z-10 w-full">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

                    {/* Text Content */}
                    <div className="w-full lg:w-1/2 text-center lg:text-left">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-primary font-medium text-sm mb-6 border border-blue-200">
                            Transforming Skin, Changing Lives
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark mb-4 leading-tight">
                            Dr. Amar
                        </h1>
                        <h2 className="text-xl md:text-2xl text-gray-600 font-medium mb-6">
                            Experienced Dermatologist & Skin Specialist
                        </h2>

                        {/* Rating */}
                        <div className="flex items-center justify-center lg:justify-start gap-2 mb-8 bg-white/60 p-3 rounded-lg inline-flex backdrop-blur-sm border border-gray-100 shadow-sm">
                            <div className="flex text-yellow-400">
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                            </div>
                            <span className="font-semibold text-dark ml-2">4.8</span>
                            <span className="text-sm text-gray-500">(106 Reviews)</span>
                        </div>

                        <p className="text-gray-600 mb-10 max-w-lg mx-auto lg:mx-0 text-lg">
                            Expert care for all your dermatological needs in Khatima. Specializing in advanced treatments for healthy, glowing skin.
                        </p>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                            <a href="tel:+918057570988" className="btn btn-primary w-full sm:w-auto mt-0 px-8 py-3.5 text-lg shadow-lg shadow-primary/30">
                                <FaPhoneAlt /> Call Now
                            </a>
                            <a
                                href="https://maps.google.com/?q=Batra+Hospital+Khatima+Uttarakhand"
                                target="_blank"
                                rel="noreferrer"
                                className="btn bg-white text-dark border border-gray-200 hover:border-primary hover:text-primary w-full sm:w-auto px-8 py-3.5 text-lg shadow-sm"
                            >
                                <FaMapMarkerAlt /> Get Directions
                            </a>
                        </div>
                    </div>

                    {/* Image/Illustration */}
                    <div className="w-full lg:w-1/2 mt-12 lg:mt-0 relative flex justify-center">
                        {/* Decorative blob behind image */}
                        <div className="absolute inset-0 bg-primary/10 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] animate-[blob_8s_infinite_alternate] blur-md mix-blend-multiply"></div>

                        {/* Professional Stock Photo Placeholder */}
                        <div className="relative w-full max-w-md aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white rotation-3">
                            <img
                                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop"
                                alt="Dermatology and Skin Care"
                                className="w-full h-full object-cover object-center"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                            <div className="absolute bottom-6 left-6 right-6 text-white">
                                <p className="font-medium text-lg leading-tight">Advanced Skincare</p>
                                <p className="text-sm opacity-90">Medical & Cosmetic Dermatology</p>
                            </div>
                        </div>

                        {/* Floating badge */}
                        <div className="absolute bottom-10 -left-6 md:left-0 lg:-left-12 bg-white p-4 rounded-xl shadow-xl flex items-center gap-4 animate-bounce-slow">
                            <div className="bg-green-100 text-green-600 p-3 rounded-full text-xl">
                                <FaStar />
                            </div>
                            <div>
                                <p className="font-bold text-dark text-lg">Trusted</p>
                                <p className="text-xs text-gray-500 font-medium">By 10,000+ Patients</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom curved divider */}
            <div className="absolute bottom-0 w-full overflow-hidden leading-0 transform rotate-180 text-white">
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="block w-[150%] h-[50px] md:h-[80px] -ml-[25%] lg:w-[110%] lg:-ml-[5%]">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="currentColor"></path>
                </svg>
            </div>
        </section>
    );
};

export default Hero;
