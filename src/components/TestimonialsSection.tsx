import React, { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import successImage from '@/assets/success-students.jpg';

const TestimonialsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const testimonials = [
    {
      name: 'Laxmi Bari',
      exam: 'Class 12 Student',
      score: 'Excellent Performance',
      branch: '60 Feet Road Center',
              testimonial: 'Best environment for students... Friendly teachers ... I have an great experience with Vadehi Coaching Classes as a student... Choosing Vadehi Coaching Classes for your child is the best choice...',
      rating: 5,
      year: '2024'
    },
    {
      name: 'Atharva Agrawal',
      exam: 'Class 11 Student',
      score: 'Outstanding Results',
      branch: '60 Feet Road Center',
      testimonial: 'Great teachers providing special support makes it a great place to learn. I had amazing experience studying here as management was precise and quality of education was up to the point. I highly recommend anyone interested in any courses provided by Vadehi Coaching Classes to do it from here.',
      rating: 5,
      year: '2024'
    },
    {
      name: 'Shreyansh Mathuria',
      exam: 'Class 10 Student',
      score: 'Top Performance',
      branch: '60 Feet Road Center',
      testimonial: 'All the faculty members are well experienced., good teaching efforts . I personally feel that each and every teacher take care of their student , they are always there to support their each and every student. Doubt clearing sessions will be taken after completion of each and every chapters/unit.',
      rating: 5,
      year: '2024'
    },
    {
      name: 'Mamta Nagla',
      exam: 'Class 12 Commerce',
      score: 'Excellent Marks',
      branch: '60 Feet Road Center',
      testimonial: 'Vadehi Coaching Classes is one of the best coaching I\'ve ever seen. The teachers are very frank with every single student. Teachers give special attention to weak students.',
      rating: 5,
      year: '2024'
    },
    {
      name: 'Shreya Mathuria',
      exam: 'Class 11 Science',
      score: 'Top Achiever',
      branch: '60 Feet Road Center',
      testimonial: 'All the faculties of Vadehi are really very supportive... They are always available for us.... They not only focus on the results but also motivate us in all the possible ways. Vadehi is not only an educational institution but it is a Second Family to all of us (students).',
      rating: 5,
      year: '2024'
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
      />
    ));
  };

  return (
    <section 
      ref={sectionRef} 
      id="testimonials" 
      className="py-20 relative overflow-hidden component-glow"
      style={{
        backgroundImage: `linear-gradient(
          135deg,
          rgba(34, 139, 87, 0.05) 0%,
          rgba(0, 121, 107, 0.05) 50%,
          rgba(255, 255, 255, 0.95) 100%
        ), url(${successImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'scroll'
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 ${isVisible ? 'fade-in-up visible' : 'fade-in-up'}`}>
            <Badge variant="outline" className="mb-4 border-primary text-primary bg-background/80">
              Success Stories
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
              What Our Students Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Hear from our successful students who have achieved their dreams through our expert coaching 
              and dedicated support system.
            </p>
          </div>

          {/* Main Testimonial Carousel */}
          <div className={`relative mb-12 ${isVisible ? 'fade-in-up visible' : 'fade-in-up'}`} style={{ animationDelay: '0.2s' }}>
            <Card className="max-w-4xl mx-auto p-8 md:p-12 bg-background/95 backdrop-blur-md border-0 shadow-elegant">
              <div className="text-center">
                {/* Quote Icon */}
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Quote className="w-8 h-8 text-primary-foreground" />
                </div>

                {/* Testimonial Content */}
                <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-8 italic">
                  "{testimonials[currentTestimonial].testimonial}"
                </blockquote>

                {/* Rating */}
                <div className="flex justify-center mb-4">
                  {renderStars(testimonials[currentTestimonial].rating)}
                </div>

                {/* Student Details */}
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-primary">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-muted-foreground">
                    {testimonials[currentTestimonial].exam} • {testimonials[currentTestimonial].score}
                  </p>
                  <div className="flex items-center justify-center space-x-4 text-sm">
                    <Badge variant="secondary" className="bg-teal/10 text-teal">
                      {testimonials[currentTestimonial].branch}
                    </Badge>
                    <span className="text-muted-foreground">
                      Batch {testimonials[currentTestimonial].year}
                    </span>
                  </div>
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-center items-center mt-8 space-x-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={prevTestimonial}
                  className="border-primary/30 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>

                {/* Dots Indicator */}
                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentTestimonial 
                          ? 'bg-primary w-8' 
                          : 'bg-primary/30 hover:bg-primary/50'
                      }`}
                    />
                  ))}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={nextTestimonial}
                  className="border-primary/30 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          </div>

          {/* Statistics */}
          <div className={`grid md:grid-cols-4 gap-6 ${isVisible ? 'fade-in-up visible' : 'fade-in-up'}`} style={{ animationDelay: '0.4s' }}>
            <Card className="p-6 text-center bg-background/95 backdrop-blur-md border-0 shadow-card hover:shadow-hover transition-all duration-300 hover-float">
              <div className="text-3xl font-bold text-primary mb-2">2000+</div>
              <div className="text-sm text-muted-foreground">Happy Students</div>
            </Card>
            <Card className="p-6 text-center bg-background/95 backdrop-blur-md border-0 shadow-card hover:shadow-hover transition-all duration-300 hover-float">
              <div className="text-3xl font-bold text-teal mb-2">1000+</div>
              <div className="text-sm text-muted-foreground">Happy Parents</div>
            </Card>
            <Card className="p-6 text-center bg-background/95 backdrop-blur-md border-0 shadow-card hover:shadow-hover transition-all duration-300 hover-float">
              <div className="text-3xl font-bold text-accent mb-2">12+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </Card>
            <Card className="p-6 text-center bg-background/95 backdrop-blur-md border-0 shadow-card hover:shadow-hover transition-all duration-300 hover-float">
              <div className="text-3xl font-bold text-success mb-2">10+</div>
              <div className="text-sm text-muted-foreground">Educational Awards</div>
            </Card>
          </div>

          {/* Call to Action */}
          <div className={`text-center mt-16 ${isVisible ? 'fade-in-up visible' : 'fade-in-up'}`} style={{ animationDelay: '0.6s' }}>
            <Card className="max-w-2xl mx-auto p-8 bg-gradient-primary border-0 shadow-elegant">
              <h3 className="text-2xl font-bold text-primary-foreground mb-4">
                Ready to Join Our Success Stories?
              </h3>
              <p className="text-primary-foreground/90 mb-6">
                Start your journey towards success with expert guidance and proven methodologies.
              </p>
              <Button 
                variant="secondary"
                size="lg"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-background text-primary hover:bg-background/90"
              >
                Begin Your Success Journey
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;