import {
    FaSmile,
    FaSun,
    FaHandSparkles,
    FaStethoscope,
    FaSyringe,
    FaVial,
    FaShieldAlt,
    FaLeaf
} from 'react-icons/fa';

const Services = () => {
    const servicesList = [
        {
            id: 1,
            title: "Acne Treatment",
            description: "Effective medical and advanced solutions for hormonal and standard acne to restore clear skin.",
            icon: <FaSmile />,
            color: "text-blue-500",
            bg: "bg-blue-50"
        },
        {
            id: 2,
            title: "Melasma Treatment",
            description: "Targeted dermatological treatments to reduce dark patches and uneven skin tone.",
            icon: <FaSun />,
            color: "text-orange-500",
            bg: "bg-orange-50"
        },
        {
            id: 3,
            title: "Skin Allergy Treatment",
            description: "Accurate diagnosis, relief and management for various skin allergies and sudden rashes.",
            icon: <FaShieldAlt />,
            color: "text-red-500",
            bg: "bg-red-50"
        },
        {
            id: 4,
            title: "Pigmentation Treatment",
            description: "Advanced personalized care to reduce stubborn hyperpigmentation and brighten skin.",
            icon: <FaHandSparkles />,
            color: "text-purple-500",
            bg: "bg-purple-50"
        },
        {
            id: 5,
            title: "Urticaria Treatment",
            description: "Diagnosis and effective, long-term treatment plan for itchy welts and chronic hives.",
            icon: <FaSyringe />,
            color: "text-pink-500",
            bg: "bg-pink-50"
        },
        {
            id: 6,
            title: "General Skin Consultation",
            description: "Comprehensive diagnosis and treatment advice for any undiagnosed skin worries or conditions.",
            icon: <FaStethoscope />,
            color: "text-primary",
            bg: "bg-blue-100"
        },
        {
            id: 7,
            title: "Mole Removal",
            description: "Safe, professional, and cosmetically aesthetic removal of unwanted or suspicious moles.",
            icon: <FaVial />,
            color: "text-teal-500",
            bg: "bg-teal-50"
        },
        {
            id: 8,
            title: "Skin Care Management",
            description: "Personalized daily skincare routines and medical-grade product recommendations.",
            icon: <FaLeaf />,
            color: "text-green-500",
            bg: "bg-green-50"
        }
    ];

    return (
        <section id="services" className="section-padding bg-accent">
            <div className="container-custom">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-block px-3 py-1 rounded-full bg-blue-100 text-primary font-medium text-sm mb-4">
                        How We Can Help
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">Our Medical Services</h2>
                    <div className="w-24 h-1 bg-primary mx-auto mb-6 rounded-full"></div>
                    <p className="text-gray-600 text-lg">
                        Comprehensive dermatological care for various skin conditions using evidence-based medical approaches.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {servicesList.map((service) => (
                        <div
                            key={service.id}
                            className="bg-white p-6 md:p-8 rounded-2xl shadow-soft hover:shadow-card transition-all duration-300 transform hover:-translate-y-2 border border-transparent hover:border-blue-100 group"
                        >
                            <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-6 ${service.bg} ${service.color} group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-dark mb-3 group-hover:text-primary transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
