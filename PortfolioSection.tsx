import { useEffect, useRef } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Play } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const PortfolioSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation with parallax effect
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Portfolio items animation
      const portfolioItems = gridRef.current?.children;
      if (portfolioItems) {
        gsap.fromTo(portfolioItems,
          { opacity: 0, y: 100, rotationX: 15 },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.15,
            scrollTrigger: {
              trigger: gridRef.current,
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

  const portfolioItems = [
    {
      title: "E-commerce Fashion Brand",
      category: "Social Commerce",
      description: "Increased sales by 400% through strategic Instagram Shopping integration and influencer partnerships.",
      metrics: ["400% Sales Increase", "2.3M Reach", "15% Conversion Rate"],
      image: "// Replace with project image",
      type: "image"
    },
    {
      title: "Tech Startup Launch",
      category: "Brand Awareness",
      description: "Built community of 50K+ followers pre-launch, resulting in successful product debut and funding.",
      metrics: ["50K+ Followers", "1.2M Video Views", "$500K Funding"],
      image: "// Replace with project demo video",
      type: "video"
    },
    {
      title: "Restaurant Chain Revival",
      category: "Local Marketing",
      description: "Revitalized brand image across 25 locations using location-based targeting and user-generated content.",
      metrics: ["25 Locations", "60% Engagement ↑", "200% Store Visits ↑"],
      image: "// Replace with project image",
      type: "image"
    },
    {
      title: "SaaS Platform Growth",
      category: "B2B Marketing",
      description: "Generated 500+ qualified leads monthly through LinkedIn thought leadership and targeted campaigns.",
      metrics: ["500+ Leads/Month", "32% Lead Quality ↑", "180% ROI"],
      image: "// Replace with project demo video",
      type: "video"
    }
  ];

  return (
    <section ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/3 to-primary/5" />
      
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-20">
          <h2 
            ref={titleRef}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            <span className="text-foreground">Success</span>
            <br />
            <span className="text-gradient-primary">Stories</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real results from real businesses. See how we've transformed chaotic social media 
            into strategic growth engines for brands across industries.
          </p>
        </div>

        {/* Portfolio grid */}
        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {portfolioItems.map((item, index) => (
            <Card 
              key={index}
              className="group bg-gradient-card border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-glow overflow-hidden"
            >
              <CardContent className="p-0">
                {/* Project thumbnail */}
                <div className="relative h-64 bg-gradient-to-br from-muted via-muted/80 to-primary/20 overflow-hidden">
                  {/* Placeholder for image/video */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center space-y-4">
                      {item.type === 'video' ? (
                        <Play className="w-16 h-16 mx-auto text-primary/60" />
                      ) : (
                        <div className="w-16 h-16 mx-auto bg-primary/20 rounded-lg flex items-center justify-center">
                          <ArrowUpRight className="w-8 h-8 text-primary" />
                        </div>
                      )}
                      <p className="text-sm text-muted-foreground font-mono">
                        {item.image}
                      </p>
                    </div>
                  </div>
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center text-white">
                      <ArrowUpRight className="w-12 h-12 mx-auto mb-2" />
                      <span className="font-semibold">View Case Study</span>
                    </div>
                  </div>
                  
                  {/* Category badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-background/90 backdrop-blur-sm rounded-full text-sm font-medium text-primary">
                    {item.category}
                  </div>
                </div>

                {/* Project details */}
                <div className="p-6 space-y-4">
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    {item.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>

                  {/* Metrics */}
                  <div className="flex flex-wrap gap-3 pt-2">
                    {item.metrics.map((metric, metricIndex) => (
                      <div 
                        key={metricIndex}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                      >
                        {metric}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View all projects CTA */}
        <div className="text-center mt-16">
          <button className="group px-8 py-4 bg-transparent border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:shadow-glow">
            View All Case Studies
            <ArrowUpRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;