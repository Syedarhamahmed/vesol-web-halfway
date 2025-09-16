import { useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { gsap } from 'gsap';

const HeroSection = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const tl = gsap.timeline();
    
    // Initial setup - hide elements
    gsap.set([titleRef.current, subtitleRef.current, buttonsRef.current], {
      opacity: 0,
      y: 60
    });
    
    gsap.set(logoRef.current, {
      opacity: 0,
      scale: 0.8
    });
    
    // Animate elements in sequence
    tl.to(logoRef.current, {
      opacity: 1,
      scale: 1,
      duration: 1,
      ease: "back.out(1.7)"
    })
    .to(titleRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.3")
    .to(subtitleRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.4")
    .to(buttonsRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.4");
    
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/10" />
      <div className="absolute inset-0 bg-gradient-hero animate-float" />
      
      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>
      
      {/* Content */}
      <div className="container mx-auto px-4 z-20 relative text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Logo/Brand */}
          <div ref={logoRef} className="mb-8">
            <h2 className="text-2xl font-bold text-gradient-primary mb-2">VESOL MARKETING</h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full" />
          </div>
          
          {/* Main heading */}
          <h1 
            ref={titleRef}
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tight"
          >
            <span className="block text-gradient-primary">FROM CHAOS</span>
            <span className="block text-foreground">TO CLARITY</span>
            <span className="block text-secondary text-4xl md:text-6xl lg:text-7xl font-light mt-4">
              in Social Media
            </span>
          </h1>
          
          {/* Subtitle */}
          <p 
            ref={subtitleRef}
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            We transform chaotic social media presence into strategic, 
            data-driven campaigns that build communities and drive real business results.
            {/* Add hero image/video here */}
          </p>
          
          {/* CTA Buttons */}
          <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <Button 
              size="lg" 
              className="text-lg px-12 py-6 bg-gradient-primary hover:shadow-glow transition-all duration-300 hover:scale-105 shadow-elegant"
            >
              Transform Your Brand
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-12 py-6 border-primary/30 hover:bg-primary/10 hover:shadow-neon transition-all duration-300"
            >
              View Case Studies
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 max-w-2xl mx-auto">
            {[
              { number: "500+", label: "Brands Transformed" },
              { number: "10M+", label: "Engagements Generated" },
              { number: "300%", label: "Average ROI Increase" },
              { number: "24/7", label: "Monitoring & Support" }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-2xl md:text-3xl font-bold text-primary group-hover:text-secondary transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/40 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full animate-pulse mt-2" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;