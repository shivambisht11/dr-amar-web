import { FaHospital, FaMapMarkerAlt, FaClock, FaExclamationTriangle, FaStethoscope } from 'react-icons/fa';

const ClinicInfo = () => {
    return (
        <section id="clinic" className="section-padding bg-white relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-lightBlue/30 rounded-l-full -mr-[20%] skew-x-12 -z-10 hidden lg:block"></div>

            <div className="container-custom">
                <div className="text-center md:text-left mb-12 lg:hidden">
                    <div className="inline-block px-3 py-1 rounded-full bg-blue-50 text-primary font-medium text-sm mb-4">
                        Visit Us
                    </div>
                    <h2 className="text-3xl font-bold text-dark mb-4">Clinic Details</h2>
                    <div className="w-20 h-1 bg-primary rounded-full mx-auto md:mx-0"></div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">

                    {/* Info Side */}
                    <div className="w-full lg:w-5/12">
                        <div className="hidden lg:block mb-10">
                            <div className="inline-block px-3 py-1 rounded-full bg-blue-50 text-primary font-medium text-sm mb-4">
                                Visit Us
                            </div>
                            <h2 className="text-4xl font-bold text-dark mb-4">Clinic Details</h2>
                            <div className="w-20 h-1 bg-primary rounded-full"></div>
                        </div>

                        <div className="space-y-8 bg-white lg:bg-transparent p-6 sm:p-8 lg:p-0 rounded-2xl shadow-soft lg:shadow-none border border-gray-100 lg:border-transparent">

                            <div className="flex gap-4 items-start">
                                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary text-xl flex-shrink-0 mt-1">
                                    <FaHospital />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-dark mb-1">Clinic Name</h3>
                                    <p className="text-gray-700 text-lg">Batra Hospital</p>
                                </div>
                            </div>

                            <div className="flex gap-4 items-start">
                                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary text-xl flex-shrink-0 mt-1">
                                    <FaMapMarkerAlt />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-dark mb-1">Address</h3>
                                    <p className="text-gray-700 leading-relaxed">
                                        Ward Number 5<br />
                                        Batra Hospital<br />
                                        Melaghat Road, Ward Number 6<br />
                                        Khatima, Uttarakhand – 262308
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4 items-start">
                                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary text-xl flex-shrink-0 mt-1">
                                    <FaClock />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-dark mb-1">Timing</h3>
                                    <p className="text-gray-700 flex items-center gap-2">
                                        <span className="font-semibold w-16">Sunday:</span>
                                        <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded text-sm font-medium">8:00 AM – 5:00 PM</span>
                                    </p>
                                </div>
                            </div>

                        </div>

                        {/* Important Note */}
                        <div className="mt-8 p-4 sm:p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-lg shadow-sm flex gap-3">
                            <FaExclamationTriangle className="text-amber-500 text-xl flex-shrink-0 mt-0.5" />
                            <div>
                                <strong className="text-amber-800 block mb-1">Important Note:</strong>
                                <p className="text-amber-700 text-sm leading-relaxed">
                                    Due to high patient rush waiting time may vary between 1 hour to 6 hours. Please plan your visit accordingly.
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Map Side */}
                    <div className="w-full lg:w-7/12 h-[300px] sm:h-[400px] md:h-[450px] lg:h-[600px] rounded-2xl overflow-hidden shadow-card border-[6px] border-white relative z-10 group">
                        {/* Overlay hint that disappears on hover/interaction */}
                        <div className="absolute inset-0 bg-primary/5 pointer-events-none group-hover:bg-transparent transition-colors duration-500"></div>

                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14006.598692791833!2d79.95758113642199!3d28.9100863897184!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a061b4db1b12b5%3A0xc6cbdeaf968ad93f!2sKhatima%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Dr Amar Clinic Location"
                            className="grayscale-[20%] contrast-[110%] group-hover:grayscale-0 transition-all duration-500"
                        ></iframe>

                        {/* Custom map marker overlay to make it look premium */}
                        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-gray-100 flex items-center gap-3">
                            <div className="bg-primary text-white p-2 rounded-full hidden sm:block">
                                <FaStethoscope />
                            </div>
                            <div>
                                <p className="font-bold text-sm text-dark">Dr Amar Clinic</p>
                                <p className="text-xs text-gray-500">Batra Hospital, Khatima</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ClinicInfo;
