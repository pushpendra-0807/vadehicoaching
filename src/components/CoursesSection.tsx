import React, { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, BookOpen, TrendingUp, ArrowRight } from 'lucide-react';

const CoursesSection = () => {
  const [isVisible, setIsVisible] = useState(false);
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

  const courses = [
    {
      title: 'Class 6th–8th',
      subtitle: 'All Subjects Foundation',
      description: 'CBSE & MP Board curriculum: Maths, Science, English, SST, Hindi with conceptual clarity and regular practice.',
      duration: 'Full Year',
      batchSize: '25 Students',
      successRate: '95%',
      highlights: ['Conceptual Clarity', 'Regular Practice', 'Foundation Building'],
      color: 'primary',
      popular: true
    },
    {
      title: 'Class 9th–10th',
      subtitle: 'Board + Foundation',
      description: 'Board preparation with NTSE/Olympiad foundation courses. Strong focus on logic building and revision.',
      duration: 'Full Year',
      batchSize: '30 Students',
      successRate: '90%',
      highlights: ['NTSE Foundation', 'Olympiad Prep', 'Logic Building'],
      color: 'teal'
    },
    {
      title: 'Class 11th–12th (PCM)',
      subtitle: 'Physics, Chemistry & Maths',
      description: 'Physics, Chemistry & Maths board preparation with CUET-oriented guidance and dedicated doubt support.',
      duration: 'Full Year',
      batchSize: '25 Students',
      successRate: '92%',
      highlights: ['Board Preparation', 'CUET Guidance', 'Doubt Support'],
      color: 'accent'
    },
    {
      title: 'Class 11th–12th (PCB)',
      subtitle: 'Physics, Chemistry & Biology',
      description: 'Biology, Physics & Chemistry focused batches for board & CUET exams. Includes test series and analysis.',
      duration: 'Full Year',
      batchSize: '25 Students',
      successRate: '91%',
      highlights: ['Medical Stream Focus', 'Test Series', 'Performance Analysis'],
      color: 'success'
    },
    {
      title: 'Class 11th–12th (Commerce)',
      subtitle: 'Accountancy, Business & Economics',
      description: 'Accountancy, Business Studies & Economics with board + CUET preparation & practical understanding.',
      duration: 'Full Year',
      batchSize: '30 Students',
      successRate: '89%',
      highlights: ['Board + CUET Prep', 'Practical Learning', 'Case Studies'],
      color: 'secondary'
    },
    {
      title: 'CUET Support Batches',
      subtitle: 'Entrance Exam Preparation',
      description: 'Additional CUET-oriented sessions for both Science and Commerce streams to boost entrance readiness.',
      duration: '6 Months',
      batchSize: '20 Students',
      successRate: '85%',
      highlights: ['Entrance Focus', 'Mock Tests', 'Strategy Sessions'],
      color: 'primary'
    }
  ];

  const handleEnquiry = (courseName: string) => {
    // Scroll to contact form with course pre-selected
    const contactForm = document.getElementById('contact');
    if (contactForm) {
      contactForm.scrollIntoView({ behavior: 'smooth' });
      // You could also pass the course name to pre-fill the form
    }
  };

  return (
    <section ref={sectionRef} id="courses" className="py-20 bg-background relative overflow-hidden component-glow">
      {/* Background Elements */}
      <div className="hidden sm:block absolute top-0 left-0 w-full h-full opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 ${isVisible ? 'fade-in-up visible' : 'fade-in-up'}`}>
            <Badge variant="outline" className="mb-4 border-primary text-primary">
              Our Courses
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
              Comprehensive Coaching Programs
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Choose from our comprehensive range of coaching programs for Classes 6 to 12 
              across Science (PCM/PCB) and Commerce streams with CBSE & MP Board focus.
            </p>
          </div>

          {/* Courses Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <Card 
                key={index}
                className={`group relative overflow-hidden border-0 shadow-card hover:shadow-hover transition-all duration-500 cursor-pointer hover-float ${
                  isVisible ? 'fade-in-up visible' : 'fade-in-up'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Popular Badge */}
                {course.popular && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-gradient-primary text-primary-foreground font-semibold">
                      Most Popular
                    </Badge>
                  </div>
                )}

                {/* Course Header */}
                <div className={`h-2 bg-gradient-to-r ${
                  course.color === 'primary' ? 'from-primary to-primary-glow' :
                  course.color === 'teal' ? 'from-teal to-teal-dark' :
                  course.color === 'accent' ? 'from-accent to-accent' :
                  course.color === 'success' ? 'from-success to-success' :
                  'from-secondary to-secondary'
                }`} />

                <div className="p-6">
                  {/* Title */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-primary mb-1">{course.title}</h3>
                    <p className="text-sm text-muted-foreground">{course.subtitle}</p>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {course.description}
                  </p>

                  {/* Course Stats */}
                  <div className="grid grid-cols-3 gap-3 mb-6 text-center">
                    <div className="flex flex-col items-center">
                      <Clock className="w-4 h-4 text-primary mb-1" />
                      <span className="text-xs text-muted-foreground">{course.duration}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Users className="w-4 h-4 text-teal mb-1" />
                      <span className="text-xs text-muted-foreground">{course.batchSize}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <TrendingUp className="w-4 h-4 text-success mb-1" />
                      <span className="text-xs text-muted-foreground">{course.successRate}</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mb-6">
                    <div className="flex items-center mb-2">
                      <BookOpen className="w-4 h-4 text-primary mr-2" />
                      <span className="text-sm font-medium text-primary">Key Features</span>
                    </div>
                    <ul className="space-y-1">
                      {course.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-xs text-muted-foreground flex items-center">
                          <span className="w-1 h-1 bg-primary rounded-full mr-2 flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <Button 
                    onClick={() => handleEnquiry(course.title)}
                    className={`w-full group/btn ${
                      course.color === 'primary' ? 'bg-gradient-primary hover:opacity-90' :
                      course.color === 'teal' ? 'bg-teal hover:bg-teal-dark' :
                      course.color === 'accent' ? 'bg-accent hover:bg-accent/90' :
                      course.color === 'success' ? 'bg-success hover:bg-success/90' :
                      'bg-secondary hover:bg-secondary/90'
                    } text-white`}
                  >
                    Enquire Now
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className={`text-center mt-16 ${isVisible ? 'fade-in-up visible' : 'fade-in-up'}`} style={{ animationDelay: '0.8s' }}>
            <Card className="max-w-2xl mx-auto p-8 bg-gradient-section border-0 shadow-elegant">
              <h3 className="text-2xl font-bold text-primary mb-4">
                Can't Find Your Course?
              </h3>
              <p className="text-muted-foreground mb-6">
                We offer customized coaching programs for various other competitive exams. 
                Contact us to discuss your specific requirements.
              </p>
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                onClick={() => handleEnquiry('Custom Course')}
              >
                Contact for Custom Coaching
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;