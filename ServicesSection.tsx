import { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Zap, Target, BarChart3, Palette } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ServicesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Cards staggered animation
      const cards = cardsRef.current?.children;
      if (cards) {
        gsap.fromTo(cards,
          { opacity: 0, y: 80, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.2,
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 75%",
              end: "bottom 25%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const services = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Social Media Strategy",
      description: "Data-driven strategies tailored to your brand's unique voice and goals. We analyze your market, competitors, and audience to create winning campaigns.",
      features: ["Audience Analysis", "Content Planning", "Competitor Research", "KPI Setting"]
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Content Creation",
      description: "Stunning visuals and compelling copy that stops the scroll and drives engagement. From graphics to videos, we create content that converts.",
      features: ["Visual Design", "Video Production", "Copywriting", "Brand Guidelines"]
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Paid Advertising",
      description: "Maximize ROI with expertly crafted ad campaigns across all major platforms. We optimize for conversions, not just clicks.",
      features: ["Campaign Setup", "A/B Testing", "Audience targeting", "Performance Optimization"]
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Analytics & Growth",
      description: "Transform data into actionable insights. Our detailed reporting shows exactly how social media drives your business growth.",
      features: ["Performance Tracking", "Growth Analysis", "ROI Reporting", "Strategy Optimization"]
    }
  ];

  return (
    <section ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/5 to-background" />
      
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-20">
          <h2 
            ref={titleRef}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            <span className="text-gradient-primary">Our Services</span>
            <br />
            <span className="text-foreground">Drive Real Results</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From strategy to execution, we handle every aspect of your social media presence 
            so you can focus on what you do best – running your business.
          </p>
        </div>

        {/* Services grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="bg-gradient-card border-border/50 hover:border-primary/30 transition-all duration-300 group hover:shadow-glow"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    {service.icon}
                  </div>
                  <CardTitle className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-20">
          <p className="text-lg text-muted-foreground mb-6">
            Ready to transform your social media presence?
          </p>
          <button className="px-8 py-4 bg-gradient-primary text-primary-foreground font-semibold rounded-lg hover:shadow-glow transition-all duration-300 hover:scale-105">
            Get Your Free Strategy Call
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;