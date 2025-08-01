import React, { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin, Award } from 'lucide-react';
import { NeonButton } from '@/components/ui/neon-button';
import heroImage from '@/assets/hero-classroom.jpg';

const HeroSection = () => {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current && contentRef.current) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        parallaxRef.current.style.transform = `translateY(${rate}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleEnquire = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleVisitBranch = () => {
    document.getElementById('branches')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden component-glow">
      {/* Parallax Background */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 w-full h-[120%] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(
            135deg,
            rgba(34, 139, 87, 0.1) 0%,
            rgba(0, 121, 107, 0.1) 50%,
            rgba(255, 255, 255, 0.9) 100%
          ), url(${heroImage})`
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-hero opacity-80" />

      {/* Floating Academic Elements */}
      <div className="hidden sm:block absolute top-20 left-10 w-16 h-16 bg-primary/10 rounded-full animate-parallax-float" />
      <div className="hidden sm:block absolute top-40 right-20 w-12 h-12 bg-teal/10 rounded-lg animate-gentle-bounce" style={{ animationDelay: '1s' }} />
      <div className="hidden sm:block absolute bottom-40 left-20 w-20 h-20 bg-accent/10 rounded-full animate-parallax-float" style={{ animationDelay: '2s' }} />

      {/* Content */}
      <div ref={contentRef} className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center bg-primary/10 backdrop-blur-sm rounded-full px-6 py-2 mb-6 border border-primary/20">
            <Award className="w-4 h-4 text-primary mr-2" />
            <span className="text-primary font-medium">Indore's Premier Coaching Institute</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="text-primary">Vadehi Coaching Classes</span>
            <br />
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Quality Education on 60 Feet Road
            </span>
          </h1>

          {/* Tagline */}
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Expert coaching for <span className="font-semibold text-primary">Classes 6 to 12 • Science (PCM/PCB) & Commerce</span>
            <br />
            <span className="flex items-center justify-center mt-2 text-base">
              <MapPin className="w-4 h-4 mr-2 text-teal" />
              CBSE, ICSE & MP Board • Located on 60 Feet Road, Indore
            </span>
          </p>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto mb-10">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary">2000+</div>
              <div className="text-sm text-muted-foreground">Happy Students</div>
            </div>
            <div className="text-center border-l border-r border-border/50">
              <div className="text-2xl md:text-3xl font-bold text-teal">12+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-accent">1000+</div>
              <div className="text-sm text-muted-foreground">Happy Parents</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <NeonButton 
              size="lg" 
              variant="neon"
              onClick={handleEnquire}
              className="bg-gradient-primary hover:opacity-90 text-primary-foreground px-8 py-6 text-lg font-semibold hover-float group"
            >
              Enquire Now
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </NeonButton>
            
            <NeonButton 
              variant="neon"
              size="lg"
              onClick={handleVisitBranch}
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-6 text-lg font-semibold hover-float"
            >
              Visit Our Branches
            </NeonButton>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-gentle-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;