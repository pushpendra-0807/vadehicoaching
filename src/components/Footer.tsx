import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Facebook, 
  Instagram, 
  Youtube, 
  ArrowUp,
  Award,
  Users,
  BookOpen
} from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Our Courses', href: '#courses' },
    { label: 'Branches', href: '#branches' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact Us', href: '#contact' }
  ];

  const courses = [
    'Class 6th-8th All Subjects',
    'Class 9th-10th Foundation',
    'Class 11th-12th PCM',
    'Class 11th-12th PCB',
    'Class 11th-12th Commerce',
    'CUET Support Batches'
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', color: 'bg-blue-600 hover:bg-blue-700' },
    { icon: Instagram, href: '#', color: 'bg-pink-600 hover:bg-pink-700' },
    { icon: Youtube, href: '#', color: 'bg-red-600 hover:bg-red-700' }
  ];

  return (
    <footer className="bg-gradient-to-br from-primary/5 to-teal/5 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-teal/5 rounded-full blur-3xl" />

      {/* CTA Section */}
      <div className="py-16 relative z-10">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto p-8 md:p-12 bg-gradient-primary border-0 shadow-elegant text-center">
            <div className="mb-6">
              <Badge className="bg-white/20 text-primary-foreground border-white/30 mb-4">
                Ready to Start?
              </Badge>
              <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
                Join Vadehi Coaching Classes Today
              </h3>
              <p className="text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed">
                Take the first step towards academic excellence. Get expert guidance, 
                comprehensive study material, and proven teaching methodologies.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                variant="secondary"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-primary hover:bg-white/90"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Start Your Journey
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => window.open('https://wa.me/919876543210', '_blank')}
                className="border-white/30 text-primary-foreground hover:bg-white/10"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call for Demo Class
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-12 border-t border-border/30 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            
            {/* Company Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-xl">V</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary">Vadehi Coaching Classes</h3>
                    <p className="text-sm text-muted-foreground">Quality Education</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Empowering students with quality education and comprehensive coaching for Classes 6-12 
                  across Science and Commerce streams.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-lg font-bold text-primary">500+</div>
                  <div className="text-xs text-muted-foreground">Students</div>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 bg-teal/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Award className="w-5 h-5 text-teal" />
                  </div>
                  <div className="text-lg font-bold text-teal">95%</div>
                  <div className="text-xs text-muted-foreground">Success</div>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Clock className="w-5 h-5 text-accent" />
                  </div>
                  <div className="text-lg font-bold text-accent">10+</div>
                  <div className="text-xs text-muted-foreground">Years</div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-primary mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center group"
                    >
                      <span className="w-2 h-2 bg-primary/30 rounded-full mr-3 group-hover:bg-primary transition-colors" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Courses */}
            <div>
              <h4 className="text-lg font-semibold text-primary mb-6">Our Courses</h4>
              <ul className="space-y-3">
                {courses.map((course, index) => (
                  <li key={index}>
                    <a 
                      href="#courses"
                      className="text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center group"
                    >
                      <span className="w-2 h-2 bg-teal/30 rounded-full mr-3 group-hover:bg-teal transition-colors" />
                      {course}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold text-primary mb-6">Contact Info</h4>
              <div className="space-y-4">
                
                {/* Main Location */}
                <div className="space-y-2">
                  <h5 className="font-medium text-primary">Our Center</h5>
                  <div className="flex items-start space-x-2">
                    <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">
                      60 Feet Road, Indore, Madhya Pradesh
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-teal flex-shrink-0" />
                    <a href="tel:+919876543210" className="text-sm text-muted-foreground hover:text-teal">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                {/* Email & Hours */}
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                  <a 
                    href="mailto:info@vadehicoaching.com" 
                    className="text-sm text-muted-foreground hover:text-accent"
                  >
                    info@vadehicoaching.com
                  </a>
                </div>

                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-success flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    Mon-Sat: 9:00 AM - 7:30 PM
                  </p>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6">
                <h5 className="font-medium text-primary mb-3">Follow Us</h5>
                <div className="flex space-x-3">
                  {socialLinks.map((social, index) => (
                    <Button
                      key={index}
                      size="sm"
                      className={`w-10 h-10 p-0 ${social.color} text-white transition-all duration-300 hover:scale-110`}
                      onClick={() => window.open(social.href, '_blank')}
                    >
                      <social.icon className="w-4 h-4" />
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="py-6 border-t border-border/30 relative z-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground text-center md:text-left">
              <p>
                © {currentYear} Vadehi Coaching Classes. All rights reserved. 
                <span className="ml-2">
                  Empowering dreams, creating success stories.
                </span>
              </p>
            </div>

            <Button
              onClick={scrollToTop}
              size="sm"
              className="bg-primary hover:bg-primary-glow text-primary-foreground rounded-full"
            >
              <ArrowUp className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;