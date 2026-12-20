"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const BRANDS = [
  { name: "NOON", logo: "/brands/image1.jpeg" },
  { name: "NAMSHI", logo: "/brands/image2.jpeg" },
  { name: "STYLI", logo: "/brands/image3.jpeg" },
  { name: "SHEIN", logo: "/brands/image4.jpeg" },
  { name: "OULA", logo: "/brands/image5.jpeg" },
  { name: "BRANDX", logo: "/brands/image6.jpeg" },
  { name: "LUXORA", logo: "/brands/image7.jpeg" },
  { name: "VOGARA", logo: "/brands/image8.jpeg" },
];

const VIDEOS: Array<{
  id: number;
  title: string;
  style: string;
  youtubeId?: string;
  driveId?: string;
  thumbnail?: string;
}> = [
  { id: 26, title: "Hima's Farm Cashew Ad", style: "Product", driveId: "1dk4U-1PZUHu4Oc0s1USmsuYr9SxeFJi3" },
  { id: 27, title: "Hima's Farm 3D Story", style: "3D", driveId: "1Tzl-FkIcO1CttWFdj-iGX_tbZi4ZL_XV" },
  { id: 28, title: "Fioro 3D Mascot Ad", style: "3D", driveId: "11v9pcPbKLgUqPW3EyD4sVbA697TkZFaO" },
  { id: 29, title: "Hima's Farm Honey Showcase", style: "Commercial", driveId: "1ppABcGABBhmQbS8VjUAVreQDrKc07eTF" },
  { id: 30, title: "Almond Blossom Ad", style: "Visual", driveId: "1Jq6lz8mg_mAbwOi9QSxiCtuiLZhoTCqB" },
  { id: 31, title: "Moheeb Cinematic Teaser", style: "Cinematic", driveId: "1DO7CelkyZjVR3rfBPUd2fQFdxUPwORlG" },
  { id: 32, title: "Featured Brand Ad", style: "Campaign", driveId: "1vmK_VY2l6WyCUiwY8A8TIIxxrU1NamRL" },
  { id: 33, title: "Sneakers Product Showcase", style: "UGC", driveId: "1vL3mZFc5ZQ9Pi5ie_JElX9DpUHE_uJ0w" },
  { id: 10, title: "Short Ad", style: "Short", youtubeId: "JHryTYSrxt0" },
  { id: 13, title: "Short Ad", style: "Short", youtubeId: "Bqz6Aq-F89I" },
  { id: 11, title: "Short Ad", style: "Short", youtubeId: "yFPArDEjEsM" },
  { id: 15, title: "Short Ad", style: "Short", youtubeId: "fX4s8_RhL1g" },
  { id: 12, title: "Short Ad", style: "Short", youtubeId: "_9SBqh48Lcw" },
  { id: 14, title: "Short Ad", style: "Short", youtubeId: "5fVPi70ZvBU" },
  { id: 16, title: "Short Ad", style: "Short", youtubeId: "OfyuDHfW6Sw" },
  { id: 17, title: "Perfume Promo", style: "Perfume", driveId: "16l1WyNPGVO5vn3JCpL6QG5KUjH4KTBPq" },
  { id: 18, title: "Product Showcase", style: "Showcase", driveId: "12ofxup9eoX6856VUqB7jdhU7h0rrAibM" },
  { id: 19, title: "Brand Story", style: "Story", driveId: "13mrUll6ZZfOZO104zUviO2sICsrdLSzC" },
  { id: 20, title: "Creative UGC", style: "UGC", driveId: "1ulHxQxVrL8hPS1U4UJBlMgFQm_NmG8-l" },
  { id: 21, title: "Cinematic Reveal", style: "Cinematic", driveId: "1lxbyMR8hFLKlmhSm01EdCvIOH4qUnZ4k" },
  { id: 22, title: "Dynamic Ad", style: "Dynamic", driveId: "1gzfZjmz5nBsn1WHhANBqv6sLjb0O2RqY" },
  { id: 23, title: "Digital Campaign", style: "Campaign", driveId: "1Ezn9GD2Xr8sBuRxIT9BqV_2oTlBwjeSM" },
  { id: 24, title: "Visual Showcase", style: "Visual", driveId: "1eIUF3pTg5otTGI67-yKj_g3LfU_MXyui" },
  { id: 1, title: "Animation Story", style: "Animated", youtubeId: "leclcnjnbBY" },
  { id: 2, title: "Animation Story", style: "UGC", youtubeId: "_7_PYT9S7LI" },
  { id: 3, title: "AI Cinematic Ad", style: "Cinematic", youtubeId: "j4RujPM7E3o" },
  { id: 4, title: "Product Showcase", style: "Animated", youtubeId: "TgNtrgitQT4" },
  { id: 5, title: "Talking Product Ad", style: "3D", youtubeId: "0DpU0N1V2to" },
  { id: 6, title: "AI Short Ad", style: "AI Short", youtubeId: "f9DufyiC2UA" },
  { id: 7, title: "Product Reveal", style: "Reveal", youtubeId: "vhpQ1SZ1_Ys" },
  { id: 8, title: "Viral Short", style: "Viral", youtubeId: "UY3vFH5UMT0" },
  { id: 9, title: "Trendy Ad", style: "Trendy", youtubeId: "o4mbDm45Xyw" },
  { id: 25, title: "Marine Industrial Film", style: "Cinematic", driveId: "1nCZjVolcDL1aDd70AIzAbw3REaedMcSm" },
];

function LogoMarquee() {
  const [isVisible, setIsVisible] = useState(false);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0 }
    );
    if (marqueeRef.current) observer.observe(marqueeRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={marqueeRef} className="relative mt-16 overflow-hidden">
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-12 bg-gradient-to-r from-[#000000] to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-12 bg-gradient-to-l from-[#000000] to-transparent" />

      <div className={`flex gap-6 py-10 ${isVisible ? 'animate-marquee' : ''}`} style={{ animationPlayState: isVisible ? 'running' : 'paused' }}>
        {[...BRANDS, ...BRANDS].map((brand, i) => (
          <div
            key={i}
            className="group flex h-20 w-24 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] shadow-[0_4px_24px_rgba(0,0,0,0.3)] transition-all duration-500 hover:scale-108 hover:border-[#03fb80]/30 hover:bg-white/[0.06] hover:shadow-[0_8px_32px_rgba(3,251,128,0.1)]"
          >
            <img
              src={brand.logo}
              alt={brand.name}
              loading="lazy"
              className="h-14 w-auto max-w-[80px] object-contain transition-all duration-500 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function VideoCard({
  video,
  onClick,
  index,
}: {
  video: (typeof VIDEOS)[0];
  onClick: () => void;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[9/16] overflow-hidden rounded-xl border border-white/[0.06] bg-[#1a1a1a] transition-all duration-300 sm:aspect-[3/4] lg:aspect-[3/4] group-hover:scale-[1.02]">
        <img
          src={video.youtubeId ? `https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg` : (video.thumbnail || `https://drive.google.com/thumbnail?id=${video.driveId}&sz=w800`)}
          alt={video.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            const img = e.target as HTMLImageElement;
            if (video.youtubeId && !img.dataset.fallback) {
              img.dataset.fallback = "1";
              img.src = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
            } else if (video.driveId && !img.dataset.fallback) {
              img.dataset.fallback = "1";
              img.src = `https://lh3.googleusercontent.com/d/${video.driveId}=w800`;
            } else {
              img.style.display = "none";
            }
          }}
        />

        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/40 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-[#03fb80]/40 group-hover:bg-[#03fb80]/10">
            <svg
              className="ml-0.5 h-5 w-5 text-white transition-colors duration-300 group-hover:text-[#03fb80]"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M6.3 2.84A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.27l9.344-5.891a1.5 1.5 0 000-2.538L6.3 2.841z" />
            </svg>
          </div>
        </div>

        {/* Style badge */}
        <div className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/50 px-3 py-1 text-[11px] font-medium tracking-wide text-white/70 uppercase backdrop-blur-sm">
          {video.style}
        </div>

        {/* Glow on hover */}
        <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/[0.06] transition-all duration-300 group-hover:ring-[#03fb80]/20" />
      </div>

      <p className="font-body mt-3 text-sm font-medium text-white/60 transition-colors duration-300 group-hover:text-white/90">
        {video.title}
      </p>
    </motion.div>
  );
}

function Lightbox({
  video,
  onClose,
}: {
  video: (typeof VIDEOS)[0];
  onClose: () => void;
}) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-4 w-full max-w-[280px] sm:max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a1a]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[9/16] w-full sm:aspect-video">
          <iframe
            className="absolute inset-0 h-full w-full"
            src={video.youtubeId ? `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&mute=1` : `https://drive.google.com/file/d/${video.driveId}/preview`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white/60 backdrop-blur-sm transition-colors hover:text-white"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </motion.div>
    </motion.div>
  );
}

export function SocialProof() {
  const [activeVideo, setActiveVideo] = useState<(typeof VIDEOS)[0] | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [autoSlide, setAutoSlide] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const countedRef = useRef(false);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % VIDEOS.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + VIDEOS.length) % VIDEOS.length);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setAutoSlide((prev) => (prev + 1) % 2);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused]);

  useEffect(() => {
    if (scrollContainerRef.current) {
      if (autoSlide === 1) {
        scrollContainerRef.current.scrollBy({ left: 600, behavior: "smooth" });
        setAutoSlide(0);
      }
    }
  }, [autoSlide]);

  const handleDragStart = (clientX: number) => {
    touchStartX.current = clientX;
    setIsPaused(true);
  };

  const handleDragEnd = (clientX: number) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
    setTimeout(() => setIsPaused(false), 5000);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    handleDragStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    handleDragEnd(e.changedTouches[0].clientX);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    handleDragStart(e.clientX);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    handleDragEnd(e.clientX);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !countedRef.current) {
          countedRef.current = true;
          const el = counterRef.current;
          if (!el) return;

          let startTimestamp: number | null = null;
          const target = 100;
          const duration = 1500;

          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentCount = progress * target;
            
            el.textContent = Math.floor(currentCount).toString() + "+";
            
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              el.textContent = target.toString() + "+";
            }
          };
          
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section id="work" className="relative overflow-hidden bg-[#000000] py-20 sm:py-32">
      {/* Subtle glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-[#03fb80]/[0.015] blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-8">
        {/* Header */}
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-body mb-4 text-xs font-semibold tracking-[0.25em] text-[#03fb80]/60 uppercase"
          >
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.1] tracking-[-0.02em] text-white"
          >
            Ads Built to{" "}
            <span className="text-[#03fb80]">Perform</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body mx-auto mt-5 max-w-md text-lg text-white/60"
          >
            Real creatives. Real results.
          </motion.p>
        </div>

        {/* Video Carousel - Mobile */}
        <div className="mt-16 sm:hidden">
          <div className="relative" ref={containerRef}>
            <div
              className="overflow-hidden cursor-grab active:cursor-grabbing select-none"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <motion.div
                className="flex"
                animate={{ x: `${currentSlide * -100}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {VIDEOS.map((video) => (
                  <div key={video.id} className="w-full flex-shrink-0 px-8">
                    <div className="mx-auto max-w-xs">
                      <VideoCard
                        video={video}
                        index={0}
                        onClick={() => setActiveVideo(video)}
                      />
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Dots indicator */}
            <div className="mt-6 flex justify-center gap-2">
              {VIDEOS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`h-2 rounded-full transition-all ${i === currentSlide ? "w-6 bg-[#03fb80]" : "w-2 bg-white/30"
                    }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Video Grid - Tablet & Desktop - horizontal scroll row with navigation */}
        <div 
          className="mt-16 hidden sm:block relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white/70 backdrop-blur-sm transition-colors hover:text-white hover:border-[#03fb80]/30 hover:bg-black/80"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-6 pb-4 -mx-4 px-12 scrollbar-hide"
          >
            {VIDEOS.map((video, i) => (
              <div key={video.id} className="flex-shrink-0 w-[260px] sm:w-[280px]">
                <VideoCard
                  video={video}
                  index={i}
                  onClick={() => setActiveVideo(video)}
                />
              </div>
            ))}
          </div>

          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white/70 backdrop-blur-sm transition-colors hover:text-white hover:border-[#03fb80]/30 hover:bg-black/80"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Counter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mt-16 flex max-w-3xl flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <div className="hidden h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent sm:block" />
          <div className="flex flex-col items-center gap-1 sm:flex-row sm:items-baseline sm:gap-2">
            <span
              ref={counterRef}
              className="font-heading text-3xl font-bold text-[#03fb80]"
            >
              0+
            </span>
            <span className="font-body text-center text-sm text-white/60">
              High-Performing Ads Delivered to GCC Brands
            </span>
          </div>
          <div className="hidden h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent sm:block" />
        </motion.div>

        {/* Logo Marquee */}
        <LogoMarquee />
      </div>

      {/* Lightbox */}
      {activeVideo && (
        <Lightbox video={activeVideo} onClose={() => setActiveVideo(null)} />
      )}

      {/* Bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#000000] to-transparent" />
    </section>
  );
}
