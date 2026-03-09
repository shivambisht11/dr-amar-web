import { FaCheckCircle, FaUserMd } from 'react-icons/fa';

const AboutDoctor = () => {
    return (
        <section id="about" className="section-padding bg-white relative">
            <div className="container-custom">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Image Side */}
                    <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end">
                        <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
                            {/* Background accent */}
                            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-primary rounded-2xl -z-10"></div>
                            <div className="absolute -bottom-4 -right-4 w-full h-full bg-lightBlue rounded-2xl -z-10"></div>

                            <img
                                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop"
                                alt="Dr. Amar - Dermatologist"
                                className="w-full h-auto aspect-[4/3] object-cover rounded-2xl shadow-md"
                            />

                            {/* Floating Badge */}
                            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 lg:translate-x-0 lg:-left-10 bg-white py-3 px-6 rounded-xl shadow-card whitespace-nowrap flex items-center gap-3">
                                <div className="bg-primary text-white p-2.5 rounded-full">
                                    <FaUserMd className="text-xl" />
                                </div>
                                <div>
                                    <p className="font-bold text-dark leading-tight">10+ Years</p>
                                    <p className="text-gray-500 text-sm">Experience</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content Side */}
                    <div className="w-full lg:w-1/2 mt-10 lg:mt-0">
                        <div className="inline-block px-3 py-1 rounded-full bg-blue-50 text-primary font-medium text-sm mb-4">
                            Know Your Doctor
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6">About Dr. Amar</h2>
                        <div className="w-20 h-1 bg-primary mb-8 rounded-full"></div>

                        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                            Dr. Amar is an experienced dermatologist dedicated to providing comprehensive and compassionate skin care. With a focus on patient well-being and accurate diagnosis, Dr. Amar ensures that every patient receives personalized treatment plans tailored to their unique skin needs.
                        </p>

                        <h3 className="font-semibold text-xl text-dark mb-4">Specializing In:</h3>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-2 border-l-2 border-lightBlue pl-4">
                            <li className="flex items-start gap-3">
                                <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                                <span className="text-gray-700 font-medium">Acne treatment</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                                <span className="text-gray-700 font-medium">Melasma</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                                <span className="text-gray-700 font-medium">Skin allergy</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                                <span className="text-gray-700 font-medium">Pigmentation</span>
                            </li>
                            <li className="flex items-start gap-3 sm:col-span-2">
                                <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                                <span className="text-gray-700 font-medium">General skin diseases</span>
                            </li>
                        </ul>

                        <div className="mt-10 p-5 md:p-6 bg-lightBlue/50 rounded-xl border border-blue-100 flex gap-4">
                            <div className="text-primary text-4xl opacity-50 font-serif leading-none">"</div>
                            <p className="italic text-gray-600 font-medium">
                                My mission is to help you achieve healthy, confident skin through ethical medical practices and evidence-based treatments.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AboutDoctor;
