import React from 'react';

const MapSection: React.FC = () => {
    return (
        <section className="bg-white">
            <div className="w-full h-[400px] lg:h-[500px] bg-zinc-100 relative">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.6!2d-1.5626!3d6.6885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNDEnMTguNiJOIDHCsDMzJzQ1LjQiVw!5e0!3m2!1sen!2sgh!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    title="Perfect Vision Eye Care Clinic Location in Kumasi"
                    className="absolute inset-0 w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
                ></iframe>
            </div>
        </section>
    );
};

export default MapSection;
