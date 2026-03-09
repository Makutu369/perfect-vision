import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTAStrip: React.FC = () => {
    return (
        <section className="section-md bg-brand">
            <div className="container">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-10 text-center lg:text-left">
                    <div className="max-w-2xl">
                        <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                            Your Vision is Precious
                        </h3>
                        <p className="text-white/80 text-lg">
                            Don't wait until problems arise. Regular eye exams can detect conditions early,
                            when they're most treatable. Schedule your comprehensive eye examination today.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <a
                            href="#appointment"
                            className="inline-flex items-center justify-center gap-2 bg-white text-brand py-4 px-8 font-semibold rounded-full hover:bg-zinc-100 transition-colors"
                        >
                            Book Appointment
                            <ArrowRight size={18} />
                        </a>
                        <a
                            href="tel:+233547484611"
                            className="inline-flex items-center justify-center gap-2 border-2 border-white text-white py-4 px-8 font-semibold rounded-full hover:bg-white hover:text-brand transition-colors"
                        >
                            Call Now
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTAStrip;