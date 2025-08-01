import React, { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { MapPin, Users, Award, Clock } from 'lucide-react';
import studentsImage from '@/assets/students-studying.jpg';

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: Award,
      title: 'Expert Faculty',
      description: 'Highly qualified educators for all streams with personalized teaching methods'
    },
    {
      icon: Users,
      title: '2000+ Students',
      description: 'Successfully helped 2000+ students excel in ICSE, CBSE & MP Board examinations'
    },
    {
      icon: Clock,
      title: 'Smart Classrooms',
      description: 'Airy seating & smart boards for better learning with modern teaching setup'
    },
    {
      icon: MapPin,
      title: 'Central Location',
      description: 'Heart of Indore in Usha Nagar with easy access for students across the city'
    }
  ];

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-gradient-section relative overflow-hidden component-glow">
      {/* Background Parallax Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-teal/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 ${isVisible ? 'fade-in-up visible' : 'fade-in-up'}`}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
              About Vadehi Coaching Classes
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Vadehi Coaching Classes is one of Indore's most trusted coaching institutes, 
              dedicated to nurturing academic excellence from Class 6th to 12th across Science (PCM/PCB) and Commerce streams.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className={`space-y-8 ${isVisible ? 'slide-in-left visible' : 'slide-in-left'}`}>
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-primary">
                  Empowering Dreams, Creating Success Stories
                </h3>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    At Vadehi Coaching Classes, we believe education is not just about marks; it's about mastery. 
                    With expert faculty, one-on-one mentorship, and a structured learning approach, we prepare students 
                    to thrive both in <span className="font-semibold text-primary">board exams and in life</span>. 
                    We have helped students succeed in ICSE, CBSE & MP Board exams.
                  </p>
                  <p>
                    Located on <span className="font-semibold text-primary">60 Feet Road, Indore</span>, 
                    we are transforming students into confident achievers:
                  </p>
                </div>

                {/* Branch Information */}
                <div className="space-y-4">
                  <Card className="p-4 border-l-4 border-l-primary bg-primary/5">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-primary">Our Location</h4>
                        <p className="text-sm text-muted-foreground">
                          60 Feet Road, Indore, Madhya Pradesh
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className={`relative ${isVisible ? 'slide-in-right visible' : 'slide-in-right'}`}>
              <div className="relative rounded-2xl overflow-hidden shadow-elegant">
                <img 
                  src={studentsImage} 
                  alt="Students studying at Vadehi Coaching Classes"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-primary opacity-10" />
              </div>
              
              {/* Floating Stats */}
              <div className="hidden sm:block absolute -top-6 -right-6 bg-background rounded-xl shadow-card p-4 border">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">10+</div>
                  <div className="text-xs text-muted-foreground">Years</div>
                </div>
              </div>
              
              <div className="hidden sm:block absolute -bottom-6 -left-6 bg-background rounded-xl shadow-card p-4 border">
                <div className="text-center">
                  <div className="text-2xl font-bold text-success">95%</div>
                  <div className="text-xs text-muted-foreground">Success Rate</div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mt-20">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Card 
                  key={index}
                  className={`p-6 text-center hover-float cursor-pointer group border-0 shadow-card hover:shadow-hover transition-all duration-300 ${
                    isVisible ? 'fade-in-up visible' : 'fade-in-up'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-14 h-14 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h4 className="font-semibold text-primary mb-2">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;