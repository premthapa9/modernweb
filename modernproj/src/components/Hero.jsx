import React from 'react';

const Hero = () => {
  const heroStyles = {
    content: {
      animation: 'fadeInUp 0.9s ease-out both',
    },
    imageWrapper: {
      animation: 'zoomIn 1s ease-out both',
    },
  };

  return (
    <section
      className="bg-cover bg-center text-white px-6 py-20"
      style={{
        backgroundImage:
          'linear-gradient(rgba(10, 10, 10, 0.55), rgba(10, 10, 10, 0.55)), url("https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1500&q=80")',
      }}
    >
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(24px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes zoomIn {
            from {
              opacity: 0;
              transform: scale(0.98);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }
        `}
      </style>
      <div className="mx-auto grid max-w-[1200px] gap-8 items-center lg:grid-cols-[minmax(0,1fr)_420px]">
        <div style={heroStyles.content}>
          <p className="mb-4 text-sm uppercase tracking-[0.18em] text-slate-300">
            Premium web design + modern interface
          </p>
          <h1 className="mb-6 text-[2.75rem] leading-[1.05] md:text-[3.75rem] lg:text-[4.5rem]">
            Build beautiful digital experiences with confidence.
          </h1>
          <p className="mb-8 max-w-2xl text-lg text-slate-200">
            Bring your next project to life with a hero section that combines clean typography,
            immersive photography and a fast-loading layout optimized for modern browsers.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-500"
            >
              Explore services
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-white/20 px-6 py-4 font-bold text-white transition hover:bg-white/30"
            >
              Contact team
            </a>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="overflow-hidden rounded-[24px] shadow-[0_24px_80px_rgba(0,0,0,0.24)]" style={heroStyles.imageWrapper}>
            <img
              src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80"
              alt="Creative workspace"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="overflow-hidden rounded-[20px]" style={heroStyles.imageWrapper}>
              <img
                src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=600&q=80"
                alt="Design tools"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-[20px]" style={heroStyles.imageWrapper}>
              <img
                src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=600&q=80"
                alt="Team collaboration"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
