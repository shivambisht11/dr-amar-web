import { FaStar, FaQuoteLeft, FaUserCircle } from 'react-icons/fa';

const Reviews = () => {
    const reviewsList = [
        {
            id: 1,
            name: "Verified Patient",
            text: "Best doctor in town. Highly recommended. The clinical approach is very professional and the treatment works.",
            rating: 5,
            date: "2 months ago"
        },
        {
            id: 2,
            name: "Verified Patient",
            text: "Very knowledgeable and polite doctor. Took the time to listen to my concerns and explained the condition clearly.",
            rating: 5,
            date: "4 months ago"
        },
        {
            id: 3,
            name: "Verified Patient",
            text: "Helped treat my hormonal acne successfully after years of struggling. Extremely grateful for the accurate diagnosis.",
            rating: 5,
            date: "5 months ago"
        }
    ];

    const renderStars = (rating) => {
        return Array(5).fill(0).map((_, i) => (
            <FaStar key={i} className={i < rating ? "text-yellow-400" : "text-gray-300"} />
        ));
    };

    return (
        <section id="reviews" className="section-padding bg-accent/50 relative">
            {/* Decorative quotes background */}
            <div className="absolute top-10 right-10 text-[200px] text-gray-200/50 leading-none font-serif -z-10 select-none">"</div>

            <div className="container-custom">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-block px-3 py-1 rounded-full bg-blue-100 text-primary font-medium text-sm mb-4">
                        Patient Feedback
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">What Our Patients Say</h2>
                    <div className="w-24 h-1 bg-primary mx-auto mb-6 rounded-full"></div>

                    <div className="flex flex-col items-center justify-center gap-2 mb-2">
                        <div className="flex text-2xl">
                            {renderStars(5)}
                        </div>
                        <p className="text-dark font-bold text-xl">4.8 out of 5</p>
                        <p className="text-gray-500 text-sm">Based on 106 Google Reviews</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviewsList.map((review) => (
                        <div
                            key={review.id}
                            className="bg-white p-8 rounded-2xl shadow-soft hover:shadow-card transition-shadow duration-300 relative mt-6"
                        >
                            {/* Quote Icon Badge */}
                            <div className="absolute -top-6 left-8 bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-md border-4 border-white fade-in-up">
                                <FaQuoteLeft />
                            </div>

                            <div className="pt-4 h-full flex flex-col">
                                <div className="flex text-lg mb-4">
                                    {renderStars(review.rating)}
                                </div>

                                <p className="text-gray-700 italic leading-relaxed mb-6 flex-grow">
                                    "{review.text}"
                                </p>

                                <div className="border-t border-gray-100 pt-4 flex items-center gap-3">
                                    <div className="text-gray-300 text-4xl">
                                        <FaUserCircle />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-dark text-sm">{review.name}</h4>
                                        <p className="text-xs text-gray-500">{review.date} • Google Review</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a
                        href="#"
                        onClick={(e) => {
                            e.preventDefault();
                            alert('In a real app, this would link to the Google My Business review page.');
                        }}
                        className="btn btn-outline"
                    >
                        Review Us on Google
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Reviews;
