import React, { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Phone, Clock, Car, Bus, Navigation, Award } from 'lucide-react';
import { NeonButton } from '@/components/ui/neon-button';
import ushaNagarImage from '@/assets/branch-usha-nagar.jpg';
import airportRoadImage from '@/assets/branch-airport-road.jpg';

const BranchesSection = () => {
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

  const branches = [
    {
      name: 'Usha Nagar Branch',
      title: 'Main Campus',
      address: 'Usha Nagar, Indore, Madhya Pradesh',
      phone: '+91 9302204651',
      contact: 'Main Office',
      timing: 'Mon-Sat: 8:00 AM - 8:00 PM',
      image: ushaNagarImage,
      features: ['Smart Classrooms', 'Science Labs', 'Library Facility', 'Doubt Counters'],
      transport: ['City Bus Stop', 'Auto Rickshaw Stand', 'Bike Parking'],
      coordinates: '22.7196° N, 75.8577° E',
      isMain: true
    },
    {
      name: 'Airport Road Locations',
      title: 'Additional Centers',
      address: 'Venkatesh Nagar & Palhar Nagar, Airport Road, Indore',
      phone: '+91 9302204651',
      contact: 'Airport Road Office',
      timing: 'Mon-Sat: 8:00 AM - 8:00 PM',
      image: airportRoadImage,
      features: ['Modern Infrastructure', 'Commerce Resources', 'Career Counseling', 'PT Meetings'],
      transport: ['Airport Bus Route', 'Cab Services', 'Public Transport'],
      coordinates: '22.7279° N, 75.8723° E',
      isMain: false
    }
  ];

  const handleGetDirections = (branchName: string, coordinates: string) => {
    const [lat, lng] = coordinates.split(',').map(coord => coord.trim().replace(/[°NSEW]/g, ''));
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(mapsUrl, '_blank');
  };

  const handleCall = (phone: string) => {
    window.open(`tel:${phone}`, '_self');
  };

  return (
    <section ref={sectionRef} id="branches" className="py-20 bg-gradient-section relative overflow-hidden component-glow">
      {/* Background Parallax Elements */}
      <div className="hidden sm:block absolute top-20 left-10 w-64 h-64 bg-primary/3 rounded-full blur-3xl animate-parallax-float" />
      <div className="hidden sm:block absolute bottom-20 right-10 w-80 h-80 bg-teal/3 rounded-full blur-3xl animate-gentle-bounce" />

      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 ${isVisible ? 'fade-in-up visible' : 'fade-in-up'}`}>
            <Badge variant="outline" className="mb-4 border-primary text-primary">
              Our Locations
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
              Visit Our Center
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Located conveniently on 60 Feet Road, Indore with modern facilities, 
              expert faculty, and a conducive learning environment.
            </p>
          </div>

          {/* Location */}
          <div className="max-w-4xl mx-auto">
            <Card className={`group overflow-hidden border-0 shadow-card hover:shadow-hover transition-all duration-500 ${
              isVisible ? 'fade-in-up visible' : 'fade-in-up'
            }`}>
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={ushaNagarImage} 
                  alt="Vadehi Coaching Classes - 60 Feet Road"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-primary opacity-20" />
                <Badge className="absolute top-4 left-4 bg-gradient-primary text-primary-foreground">
                  Our Center
                </Badge>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl lg:text-3xl font-bold text-primary mb-2">Vadehi Coaching Classes</h3>
                <p className="text-lg text-teal font-medium mb-6">60 Feet Road, Indore</p>

                {/* Address and Contact */}
                <Card className="p-6 border-l-4 border-l-primary bg-primary/5 mb-6">
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-foreground font-medium">60 Feet Road, Indore, Madhya Pradesh</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-teal flex-shrink-0" />
                      <div>
                        <p className="text-foreground font-medium">+91 98765 43210</p>
                        <p className="text-sm text-muted-foreground">Main Contact</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-accent flex-shrink-0" />
                      <p className="text-foreground font-medium">Mon-Sat: 8:00 AM - 8:00 PM</p>
                    </div>
                  </div>
                </Card>

                {/* Features */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-semibold text-primary mb-3 flex items-center">
                      <Award className="w-4 h-4 mr-2" />
                      Facilities & Features
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2 flex-shrink-0" />
                        Smart Classrooms
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2 flex-shrink-0" />
                        Library Facility
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2 flex-shrink-0" />
                        Doubt Counters
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-primary mb-3 flex items-center">
                      <Bus className="w-4 h-4 mr-2" />
                      Transportation
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-teal rounded-full mr-2 flex-shrink-0" />
                        City Bus Stop
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-teal rounded-full mr-2 flex-shrink-0" />
                        Auto Rickshaw Stand
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-teal rounded-full mr-2 flex-shrink-0" />
                        Bike Parking
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <NeonButton 
                    variant="neon"
                    onClick={() => window.open('https://www.google.com/maps/search/60+feet+road+indore', '_blank')}
                    className="flex-1 bg-gradient-primary hover:opacity-90 text-primary-foreground"
                  >
                    <Navigation className="w-4 h-4 mr-2" />
                    Get Directions
                  </NeonButton>
                  <Button 
                    variant="outline"
                    onClick={() => window.open('tel:+919876543210', '_self')}
                    className="flex-1 border-teal text-teal hover:bg-teal hover:text-white no-glow"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Excellence Features */}
          <div className={`mt-20 ${isVisible ? 'fade-in-up visible' : 'fade-in-up'}`} style={{ animationDelay: '0.6s' }}>
            <Card className="p-8 bg-gradient-to-r from-primary/5 via-teal/5 to-accent/5 border-0 shadow-elegant">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-primary mb-2">
                  Quality Education at One Location
                </h3>
                <p className="text-muted-foreground">
                  Experience excellence in education with modern facilities, expert faculty, 
                  and comprehensive study materials at our 60 Feet Road center.
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mb-3">
                    <Car className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h4 className="font-semibold text-primary mb-1">Easy Access</h4>
                  <p className="text-sm text-muted-foreground">Well-connected location on 60 Feet Road with public transport</p>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-gradient-teal rounded-full flex items-center justify-center mb-3">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-semibold text-teal mb-1">Flexible Timings</h4>
                  <p className="text-sm text-muted-foreground">Morning and evening batches available for all classes</p>
                </div>
                
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-3">
                    <MapPin className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <h4 className="font-semibold text-accent mb-1">Prime Location</h4>
                  <p className="text-sm text-muted-foreground">Centrally located to serve students across Indore</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BranchesSection;