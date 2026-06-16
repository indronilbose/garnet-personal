"use client";

import React from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Container from "../Container/Container";

const testimonials = [
    {
        name: "Ajay Lokhande",
        role: "Director",
        company: "AIM Mould Plast Pvt Ltd",
        content: "The ERP implementation streamlined our production processes significantly. We now have real-time visibility into our inventory and manufacturing operations.",
        rating: 5
    },
    {
        name: "Amol Raikar",
        role: "Director",
        company: "Renu Factory Automation",
        content: "Excellent support and a robust platform. It helped us automate our workflows and improved our overall team efficiency.",
        rating: 5
    },
    {
        name: "Bijendra Kumar Sharma",
        role: "Director",
        company: "BHS corrugated India Pvt Ltd",
        content: "Assimilate's ERP solution is a game-changer for our business. The financial and operational modules are perfectly integrated.",
        rating: 5
    }
];

export default function ErpTestimonials() {
    const [currentTestimonial, setCurrentTestimonial] = React.useState(0);

    const nextTestimonial = () => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section id="testimonials" className="bg-gray-900 py-10 md:py-16 relative transition-colors duration-300">
            <Container className="px-6 md:px-14">
                <div className="mb-20">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-10 text-center">What Our Clients Say</h2>
                    <div className="relative max-w-4xl mx-auto px-12">
                        <button
                            onClick={prevTestimonial}
                            className="absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded-full bg-gray-800 shadow-md hover:bg-gray-700 transition-colors border border-gray-700 text-gray-300 z-10"
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                            onClick={nextTestimonial}
                            className="absolute right-0 top-1/2 -translate-y-1/2 p-2 rounded-full bg-gray-800 shadow-md hover:bg-gray-700 transition-colors border border-gray-700 text-gray-300 z-10"
                            aria-label="Next testimonial"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>

                        <div className="bg-gray-800 rounded-2xl p-8 md:p-10 shadow-sm border border-gray-700 transition-colors duration-300 flex flex-col md:flex-row items-center md:items-start gap-8">
                            <div className="w-20 h-20 rounded-full bg-gray-700 flex items-center justify-center shrink-0 overflow-hidden">
                                {testimonials[currentTestimonial].name === "Teejay" ? (
                                    <div className="w-full h-full bg-gray-300 flex items-center justify-center text-gray-600 font-bold text-xl">TJ</div>
                                ) : (
                                    <span className="text-2xl font-bold text-gray-400">
                                        {testimonials[currentTestimonial].name.charAt(0)}
                                    </span>
                                )}
                            </div>

                            <div className="flex-1 text-center md:text-left">
                                <div className="flex justify-center md:justify-start gap-1 mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                                <blockquote className="text-lg md:text-xl text-gray-300 italic mb-6">
                                    &quot;{testimonials[currentTestimonial].content}&quot;
                                </blockquote>
                                <div>
                                    <div className="font-bold text-white text-lg">{testimonials[currentTestimonial].name}</div>
                                    <div className="text-gray-400">{testimonials[currentTestimonial].role}</div>
                                    <span className="text-blue-600 hover:text-blue-700 font-medium cursor-pointer">{testimonials[currentTestimonial].company}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
