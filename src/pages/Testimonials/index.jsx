import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Play, X, Award, CheckCircle, TrendingUp, ArrowRight, PlayCircle } from 'lucide-react';
import PageWrapper from '../../components/layout/PageWrapper';
import { 
  testimonialsData, videoTestimonials, partnerLogos, 
  successStories, testimonialStats 
} from '../../data/testimonialsData';

const Testimonials = () => {
  const navigate = useNavigate();
  const [playingVideo, setPlayingVideo] = useState(null);

  const openVideo = (video) => {
    setPlayingVideo(video);
    document.body.style.overflow = 'hidden';
  };

  const closeVideo = () => {
    setPlayingVideo(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <PageWrapper>
      {/* Hero Banner */}
      <section className="px-6 md:px-12 py-16 text-center max-w-4xl mx-auto">
        <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
          Client Feedback
        </span>
        <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-slateText mt-6 tracking-tight leading-tight">
          What Our Clients Say About Us
        </h1>
        <p className="mt-6 text-lg text-slateSecondary font-light leading-relaxed max-w-2xl mx-auto">
          We form long-term product engineering alliances with teams. Here is their honest experience working with ISOTOPE.
        </p>
      </section>

      {/* Stats Counter Section */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-20">
        <div className="glass-card-premium rounded-24 p-8 md:p-12 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center items-center">
          {testimonialStats.map((stat, idx) => (
            <div key={idx}>
              <div className="font-heading font-extrabold text-3xl md:text-4xl text-primary">
                {stat.value}
              </div>
              <div className="text-slateSecondary text-xs md:text-sm mt-2 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Video Testimonials Showcase */}
      <section className="bg-white/40 backdrop-blur-md border-y border-slate-200/50 py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
              Video Showcase
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slateText mt-4 tracking-tight">
              Customer Stories in Detail
            </h2>
            <p className="text-slateSecondary mt-4 font-light">
              Hear directly from heads of product and marketing on how we impacted their engineering velocity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {videoTestimonials.map((video) => (
              <div 
                key={video.id}
                className="group glass-card-premium rounded-24 overflow-hidden flex flex-col"
              >
                {/* Styled Video Thumbnail Gradient */}
                <div 
                  onClick={() => openVideo(video)}
                  className={`aspect-video ${video.thumbnailGradient} cursor-pointer relative flex flex-col justify-between text-white group overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-colors duration-300"></div>
                  
                  {/* Play Button Icon wrapper */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 shadow-lg relative z-10">
                      <Play size={20} fill="currentColor" className="ml-1" />
                    </div>
                  </div>

                  {/* Mock Video Control Bar Overlay */}
                  <div className="w-full p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity duration-300 mt-auto relative z-10">
                    {/* Progress Bar scrubber */}
                    <div className="w-full h-1 bg-white/30 rounded-full overflow-hidden relative">
                      <div className="bg-primary h-full w-[35%] rounded-full relative">
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white shadow"></div>
                      </div>
                    </div>
                    {/* Controls Row */}
                    <div className="flex justify-between items-center text-[9px] text-white/95">
                      <div className="flex items-center gap-2">
                        <Play size={8} fill="currentColor" />
                        <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-current"><path d="M5 17h-5v-10h5v10zm2-10v10l9 5v-20l-9 5zm11.5 5c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>
                        <span>0:45 / {video.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-current"><path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46.18 14.22 0 14 0h-4c-.22 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.27.42.49.42h4c.22 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"/></svg>
                        <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-current"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Video Info Card Info */}
                <div className="p-6 flex flex-col justify-between flex-grow bg-white/40 backdrop-blur-md">
                  <div>
                    <div className="flex gap-1 text-amber-400 mb-2">
                      {[...Array(video.rating)].map((_, i) => (
                        <Star key={i} size={12} fill="currentColor" />
                      ))}
                    </div>
                    <h3 className="font-heading font-semibold text-sm md:text-base text-slateText group-hover:text-primary transition-colors">
                      {video.title}
                    </h3>
                  </div>
                  
                  <div className="flex items-center gap-3 mt-4 pt-4 border-t border-slate-50">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slateText text-[10px] font-bold">
                      {video.clientName.split(' ').map(n=>n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-heading font-bold text-xs text-slateText">{video.clientName}</div>
                      <div className="text-slateSecondary text-[10px]">{video.position}, {video.company}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Written Client Reviews Grid */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
            Reviews
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slateText mt-4 tracking-tight">
            Honest Ratings from verified teams
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonialsData.map((item) => (
            <div 
              key={item.id}
              className="glass-card-premium p-8 rounded-24"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex gap-1 text-amber-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <span className="text-[10px] bg-slate-50 border border-slate-200 text-slateSecondary px-2.5 py-1 rounded-md font-bold uppercase tracking-wider">
                  Verified Client
                </span>
              </div>
              <p className="text-slateText text-base font-light italic leading-relaxed">
                "{item.comment}"
              </p>
              <div className="flex items-center gap-4 mt-8">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${item.gradient} flex items-center justify-center text-white text-xs font-bold`}>
                  {item.avatarInitials}
                </div>
                <div>
                  <div className="font-heading font-semibold text-sm text-slateText">{item.name}</div>
                  <div className="text-slateSecondary text-xs">{item.position}, {item.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="bg-white/40 backdrop-blur-md border-y border-slate-200/50 py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
              Case Deliveries
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slateText mt-4 tracking-tight">
              Metrics Driven Success Stories
            </h2>
            <p className="text-slateSecondary mt-4 font-light">
              Detailed descriptions of how we structured client codebase migration architectures.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {successStories.map((story) => (
              <div 
                key={story.id}
                className="glass-card-premium p-8 rounded-24 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="text-emerald-500" size={20} />
                    <span className="font-heading font-bold text-sm text-slateText uppercase tracking-wider">
                      {story.company}
                    </span>
                  </div>
                  
                  <div className="font-heading font-extrabold text-xl text-primary mb-3">
                    {story.metric}
                  </div>
                  
                  <p className="text-slateSecondary text-sm font-light leading-relaxed">
                    {story.solution}
                  </p>
                </div>

                <div className="bg-white/80 p-5 border border-slate-200/60 rounded-xl mt-6 italic text-slateText text-xs font-light leading-relaxed">
                  "{story.quote}"
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Brand Logos Banner */}
      <section className="py-16 bg-white/20 backdrop-blur-sm border-b border-slate-200/40">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
          <span className="text-xs font-semibold text-slateSecondary uppercase tracking-wider mb-6">
            Partner integrations
          </span>
          <div className="w-full flex flex-wrap justify-center items-center gap-x-16 gap-y-6">
            {partnerLogos.map((logoName, idx) => (
              <span 
                key={idx} 
                className="font-heading font-extrabold text-lg text-slateSecondary/40 hover:text-slateSecondary/80 transition-colors duration-300 cursor-default"
              >
                {logoName}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Video Overlay Modal */}
      {playingVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          {/* Modal Container */}
          <div className="bg-white w-full max-w-2xl rounded-24 shadow-2xl overflow-hidden border border-slate-100 animate-scaleUp">
            {/* Header */}
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
              <span className="font-heading font-bold text-sm text-slateText">
                Testimonial: {playingVideo.clientName}
              </span>
              <button 
                onClick={closeVideo}
                className="p-1.5 hover:bg-slate-200 rounded-full transition-colors"
                aria-label="Close video player"
              >
                <X size={18} />
              </button>
            </div>

            {/* Video Player Box Mockup */}
            <div className="aspect-video bg-black flex flex-col items-center justify-center text-white relative group">
              <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center p-8 text-center">
                <PlayCircle size={60} className="text-primary animate-pulse mb-4" />
                <span className="font-heading font-bold text-base">{playingVideo.title}</span>
                <span className="text-xs text-slate-400 mt-2">Simulated Playback Mode</span>
                
                {/* Visual playback controls */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-2 relative z-10 text-xs text-white/95">
                  {/* Timeline */}
                  <div className="w-full h-1.5 bg-slate-700/60 rounded-full overflow-hidden relative">
                    <div className="bg-primary h-full w-[25%] rounded-full relative">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow"></div>
                    </div>
                  </div>
                  {/* Control Row */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <Play size={10} fill="currentColor" />
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current"><path d="M5 17h-5v-10h5v10zm2-10v10l9 5v-20l-9 5zm11.5 5c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>
                      <span className="text-[10px]">0:15 / {playingVideo.duration}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current"><path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46.18 14.22 0 14 0h-4c-.22 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.27.42.49.42h4c.22 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"/></svg>
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer details */}
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
              <div>
                <div className="font-heading font-bold text-xs text-slateText">{playingVideo.clientName}</div>
                <div className="text-slateSecondary text-[10px]">{playingVideo.position}, {playingVideo.company}</div>
              </div>
              <button 
                onClick={closeVideo}
                className="px-4 py-2 bg-primary text-white rounded-lg text-xs font-semibold hover:bg-primary-dark transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="px-6 md:px-12 py-24 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-primary to-accent rounded-24 p-12 md:p-20 text-white text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold tracking-tight">
              Launch your success story
            </h2>
            <p className="mt-4 text-white/80 font-light text-sm md:text-base">
              Become part of our client list. Speak with our Co-Founders to layout your product goals.
            </p>
            <button 
              onClick={() => navigate('/contact')}
              className="flex items-center gap-2 px-8 py-4 bg-white text-primary font-sans font-semibold rounded-full hover:bg-slate-50 transition-colors duration-300 mt-8 shadow-lg active:scale-95 text-sm"
            >
              Get Free Quote <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Testimonials;
