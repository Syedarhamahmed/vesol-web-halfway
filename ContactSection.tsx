import { useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const contactInfoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current,
        { opacity: 0, scale: 0.8, y: 50 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Form animation
      gsap.fromTo(formRef.current,
        { opacity: 0, x: -100 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 75%",
            end: "bottom 25%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Contact info animation
      gsap.fromTo(contactInfoRef.current,
        { opacity: 0, x: 100 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contactInfoRef.current,
            start: "top 75%",
            end: "bottom 25%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-background to-background" />
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary/10 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${8 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-20">
          <h2 
            ref={titleRef}
            className="text-5xl md:text-7xl font-black mb-6 leading-tight"
          >
            <span className="block text-gradient-primary animate-glow-pulse">LET'S BUILD</span>
            <span className="block text-foreground">SOMETHING</span>
            <span className="block text-secondary">GREAT</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to transform your social media from chaos to clarity? 
            Let's start the conversation and create something amazing together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Contact form */}
          <div ref={formRef} className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground">Start Your Journey</h3>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input 
                    placeholder="Your Name"
                    className="bg-muted/50 border-border/50 focus:border-primary transition-colors duration-300"
                  />
                  <Input 
                    type="email"
                    placeholder="Email Address"
                    className="bg-muted/50 border-border/50 focus:border-primary transition-colors duration-300"
                  />
                </div>
                
                <Input 
                  placeholder="Company/Brand Name"
                  className="bg-muted/50 border-border/50 focus:border-primary transition-colors duration-300"
                />
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <select className="px-3 py-2 bg-muted/50 border border-border/50 rounded-md focus:border-primary focus:outline-none transition-colors duration-300">
                    <option>Budget Range</option>
                    <option>$5K - $10K/month</option>
                    <option>$10K - $25K/month</option>
                    <option>$25K+ /month</option>
                  </select>
                  
                  <select className="px-3 py-2 bg-muted/50 border border-border/50 rounded-md focus:border-primary focus:outline-none transition-colors duration-300">
                    <option>Primary Goal</option>
                    <option>Brand Awareness</option>
                    <option>Lead Generation</option>
                    <option>Sales Growth</option>
                    <option>Community Building</option>
                  </select>
                </div>
                
                <Textarea 
                  placeholder="Tell us about your project and current challenges..."
                  rows={5}
                  className="bg-muted/50 border-border/50 focus:border-primary transition-colors duration-300 resize-none"
                />
                
                <Button 
                  type="submit"
                  size="lg" 
                  className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300 hover:scale-105 group"
                >
                  Get Free Strategy Session
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              </form>
            </div>
          </div>

          {/* Contact information */}
          <div ref={contactInfoRef} className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground">Get In Touch</h3>
              <p className="text-muted-foreground leading-relaxed">
                Prefer to talk directly? We're here to answer your questions and 
                discuss how we can help transform your social media presence.
              </p>
            </div>

            {/* Contact methods */}
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Email Us</p>
                  <p className="text-muted-foreground">hello@vesolmarketing.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Call Us</p>
                  <p className="text-muted-foreground">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Visit Us</p>
                  <p className="text-muted-foreground">New York, NY</p>
                </div>
              </div>
            </div>

            {/* Quick stats */}
            <div className="pt-8 border-t border-border/50">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">24hrs</div>
                  <p className="text-sm text-muted-foreground">Response Time</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary mb-2">500+</div>
                  <p className="text-sm text-muted-foreground">Brands Helped</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;