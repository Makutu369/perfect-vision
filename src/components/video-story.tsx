import React, { useRef, useState } from 'react';
import { Play } from 'lucide-react';

// CLIENT FILE marketing video: public/videos/marketing-portrait.mp4 (360x640, H.264, 66 s)
// and public/videos/marketing-poster.jpg (frame at 00:36, lower overlay cropped out).

const VideoStory: React.FC = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [playing, setPlaying] = useState(false);

    const play = () => {
        const video = videoRef.current;
        if (!video) return;
        video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    };

    const pause = () => {
        const video = videoRef.current;
        if (!video) return;
        video.pause();
        setPlaying(false);
    };

    return (
        <section className="bg-bg-cool py-20 md:py-24" aria-labelledby="clinic-film-title">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <div className="max-w-2xl">
                    <span className="label mb-3">Inside the clinic</span>
                    <h2 id="clinic-film-title" className="text-3xl md:text-4xl font-bold text-text-main mb-3">
                        A closer look at our clinic
                    </h2>
                    <p className="text-text-secondary mb-6">
                        Watch the team at work in our Kumasi clinic.
                    </p>
                    <a
                        href="#appointment"
                        className="btn-primary mb-12 transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none motion-reduce:transform-none"
                    >
                        Book an Appointment
                    </a>
                </div>

                <div className="mx-auto w-full max-w-[380px]">
                    <div className="group relative aspect-[9/16] overflow-hidden rounded-2xl bg-black">
                        <video
                            ref={videoRef}
                            poster="/videos/marketing-poster.jpg"
                            playsInline
                            preload="none"
                            aria-label="Marketing video showing the Perfect Vision team at work"
                            onPlay={() => setPlaying(true)}
                            onPause={() => setPlaying(false)}
                            onEnded={() => setPlaying(false)}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:transform-none"
                        >
                            <source src="/videos/marketing-portrait.mp4" type="video/mp4" />
                        </video>

                        {!playing ? (
                            <button
                                type="button"
                                onClick={play}
                                aria-label="Play video"
                                className="absolute inset-0 flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-100 motion-reduce:transition-none motion-reduce:transform-none"
                            >
                                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand-dark shadow-lg">
                                    <Play size={22} fill="currentColor" />
                                </span>
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={pause}
                                aria-label="Pause video"
                                className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-brand-dark backdrop-blur-sm transition-transform duration-200 hover:scale-105 active:scale-100 motion-reduce:transition-none motion-reduce:transform-none"
                            >
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
                                    <rect x="4" y="3" width="3.5" height="12" rx="1" />
                                    <rect x="10.5" y="3" width="3.5" height="12" rx="1" />
                                </svg>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VideoStory;
