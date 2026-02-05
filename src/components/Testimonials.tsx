import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [containerHeight, setContainerHeight] = useState<number>(0);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  const testimonials = [
    {
      quote: "ResearchAI transformed our user research. We went from 15% response rates to 87% with WhatsApp interviews.",
      author: "Sarah Mwangi",
      role: "Head of UX Research, TechCorp Kenya"
    },
    {
      quote: "The diary studies feature is incredible. We captured authentic user behaviors over 2 weeks with 94% completion rates.",
      author: "James Ochieng",
      role: "Product Manager, FinTech Solutions"
    },
    {
      quote: "Finally, a research platform built for African markets. Our participants love the WhatsApp interface.",
      author: "Amara Ndoye",
      role: "Research Director, Market Insights Ltd"
    }
  ];

  // Calculate max height from all testimonials on mount and resize
  useEffect(() => {
    const calculateMaxHeight = () => {
      const heights = contentRefs.current.map(ref => ref?.scrollHeight || 0);
      const maxHeight = Math.max(...heights, 200); // Minimum 200px
      setContainerHeight(maxHeight);
    };

    // Initial calculation after render
    const timer = setTimeout(calculateMaxHeight, 100);
    
    // Recalculate on resize
    window.addEventListener('resize', calculateMaxHeight);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', calculateMaxHeight);
    };
  }, []);

  const goToNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToPrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimating(false), 400);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  useEffect(() => {
    const interval = setInterval(goToNext, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-h2 text-center mb-12 text-foreground">
          What our users say
        </h2>

        <div className="relative bg-accent-soft/40 rounded-card p-8 md:p-12">
          {/* Navigation Arrows */}
          <button
            onClick={goToPrev}
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 hover:bg-background flex items-center justify-center text-foreground/60 hover:text-foreground transition-all duration-200 shadow-soft z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 hover:bg-background flex items-center justify-center text-foreground/60 hover:text-foreground transition-all duration-200 shadow-soft z-10"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Fixed Height Container */}
          <div 
            className="relative overflow-hidden px-8 md:px-16"
            style={{ minHeight: containerHeight > 0 ? `${containerHeight}px` : '200px' }}
          >
            {/* Hidden measurement divs for calculating max height */}
            <div className="absolute opacity-0 pointer-events-none" aria-hidden="true">
              {testimonials.map((testimonial, index) => (
                <div
                  key={`measure-${index}`}
                  ref={(el) => (contentRefs.current[index] = el)}
                  className="text-center"
                >
                  <blockquote className="text-h3 font-normal leading-relaxed mb-8 line-clamp-4">
                    "{testimonial.quote}"
                  </blockquote>
                  <div>
                    <p className="font-medium text-body">{testimonial.author}</p>
                    <p className="text-small">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Visible testimonial with animation */}
            <div 
              className={`text-center transition-all duration-400 ease-out ${
                isAnimating 
                  ? "opacity-0 translate-y-3" 
                  : "opacity-100 translate-y-0"
              }`}
            >
              <blockquote className="text-h3 font-normal text-foreground leading-relaxed mb-8 line-clamp-4">
                "{testimonials[currentIndex].quote}"
              </blockquote>
              <div className="text-muted-foreground">
                <p className="font-medium text-foreground text-body">{testimonials[currentIndex].author}</p>
                <p className="text-small">{testimonials[currentIndex].role}</p>
              </div>
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (!isAnimating && index !== currentIndex) {
                    setIsAnimating(true);
                    setCurrentIndex(index);
                  }
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? "bg-primary w-6" 
                    : "bg-foreground/20 hover:bg-foreground/40 w-2"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
                aria-current={index === currentIndex ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
