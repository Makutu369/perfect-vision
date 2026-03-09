import { Eye, Heart, Glasses, Shield } from 'lucide-react';

const FeatureIcons: React.FC = () => {
    const features = [
        {
            icon: <Eye size={28} strokeWidth={1.5} />,
            title: "Comprehensive Exams",
            desc: "Thorough eye health assessments for patients of all ages"
        },
        {
            icon: <Heart size={28} strokeWidth={1.5} />,
            title: "Paediatric Care",
            desc: "Specialized eye care for children's developing vision"
        },
        {
            icon: <Glasses size={28} strokeWidth={1.5} />,
            title: "Quality Eyewear",
            desc: "Designer frames and prescription lenses that fit your style"
        },
        {
            icon: <Shield size={28} strokeWidth={1.5} />,
            title: "DVLA Certified",
            desc: "Official eye testing center for driver's license requirements"
        }
    ];

    return (
        <section className="section-md bg-zinc-50 border-y border-zinc-100">
            <div className="container">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-2xl group hover:shadow-lg hover:shadow-zinc-100 transition-all duration-300"
                        >
                            <div className="w-14 h-14 bg-brand-light text-brand flex items-center justify-center mb-6 rounded-xl group-hover:bg-brand group-hover:text-white transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="text-lg font-semibold text-zinc-900 mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-zinc-600 text-sm leading-relaxed">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeatureIcons;