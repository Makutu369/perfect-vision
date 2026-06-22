import React from 'react';

const MapSection: React.FC = () => {
    return (
        <section className="bg-white">
            <div className="w-full h-[400px] lg:h-[500px] bg-zinc-100 relative">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.7291462632306!2d-1.5611393252453838!3d6.671011793324066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdb9487ef59df59%3A0xd8a5e8a1c634b18b!2sPerfect%20Vision%20Eye%20Care%20Clinic!5e1!3m2!1sen!2sgh!4v1781517319781!5m2!1sen!2sgh"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    title="Perfect Vision Eye Care Clinic Location in Kumasi"
                    className="absolute inset-0 w-full h-full"
                ></iframe>
            </div>
        </section>
    );
};

export default MapSection;
