import React, { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';

const ContactSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: '',
    branch: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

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
    'Class 6th-8th (All Subjects)',
    'Class 9th-10th + Foundation',
    'Class 11th-12th (PCM)',
    'Class 11th-12th (PCB)',
    'Class 11th-12th (Commerce)',
    'CUET Support Batches',
    'General Enquiry'
  ];

  const branches = [
    '60 Feet Road Center',
    'Online Classes',
    'Home Tuition'
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Basic validation
    if (!formData.name || !formData.phone || !formData.course || !formData.branch) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      setIsSubmitting(false);
      return;
    }

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Success
      toast({
        title: "Enquiry Submitted Successfully!",
        description: "We'll contact you within 24 hours. You can also call us directly for immediate assistance.",
      });

      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        course: '',
        branch: '',
        message: ''
      });

      // Send WhatsApp message
      const whatsappMessage = `Hi! I'm interested in ${formData.course} coaching at ${formData.branch}. Name: ${formData.name}, Phone: ${formData.phone}`;
      const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(whatsappMessage)}`;
      window.open(whatsappUrl, '_blank');

    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Please try again or contact us directly.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+91 98765 43210'],
      color: 'primary'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      details: ['+91 98765 43210'],
      color: 'success'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@vadehicoaching.com'],
      color: 'teal'
    },
    {
      icon: Clock,
      title: 'Operating Hours',
      details: ['Mon-Sat: 8:00 AM - 8:00 PM', 'Sunday: Closed'],
      color: 'accent'
    }
  ];

  return (
    <section ref={sectionRef} id="contact" className="py-20 bg-background relative overflow-hidden component-glow">
      {/* Background Elements */}
      <div className="hidden sm:block absolute top-0 right-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
      <div className="hidden sm:block absolute bottom-0 left-0 w-80 h-80 bg-teal/3 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 ${isVisible ? 'fade-in-up visible' : 'fade-in-up'}`}>
            <Badge variant="outline" className="mb-4 border-primary text-primary">
              Get In Touch
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
              Start Your Success Journey
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ready to begin your preparation with Vadehi Coaching Classes? Fill out the enquiry form below or contact us directly. 
              Our counselors will guide you to choose the best course for your goals.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className={`lg:col-span-1 space-y-6 ${isVisible ? 'slide-in-left visible' : 'slide-in-left'}`}>
              <div>
                <h3 className="text-2xl font-bold text-primary mb-6">Contact Information</h3>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <Card key={index} className="p-4 hover-float border-0 shadow-card">
                      <div className="flex items-start space-x-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          info.color === 'primary' ? 'bg-gradient-primary' :
                          info.color === 'success' ? 'bg-success' :
                          info.color === 'teal' ? 'bg-teal' :
                          'bg-accent'
                        }`}>
                          <info.icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-primary mb-2">{info.title}</h4>
                          {info.details.map((detail, idx) => (
                            <p key={idx} className="text-sm text-muted-foreground">
                              {detail}
                            </p>
                          ))}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <Card className="p-6 bg-gradient-section border-0 shadow-card">
                <h4 className="font-semibold text-primary mb-4">Need Immediate Help?</h4>
                <div className="space-y-3">
                  <Button 
                    className="w-full bg-success hover:bg-success/90 text-white"
                    onClick={() => window.open('https://wa.me/919876543210', '_blank')}
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    WhatsApp Now
                  </Button>
                  <Button 
                    variant="outline"
                    className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    onClick={() => window.open('tel:+919876543210', '_self')}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call Directly
                  </Button>
                </div>
              </Card>
            </div>

            {/* Enquiry Form */}
            <div className={`lg:col-span-2 ${isVisible ? 'slide-in-right visible' : 'slide-in-right'}`}>
              <Card className="p-8 border-0 shadow-elegant">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-primary mb-2">Send Us Your Enquiry</h3>
                  <p className="text-muted-foreground">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-primary font-medium">
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Enter your full name"
                        className="border-primary/30 focus:border-primary"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-primary font-medium">
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="Enter your phone number"
                        className="border-primary/30 focus:border-primary"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-primary font-medium">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter your email address"
                      className="border-primary/30 focus:border-primary"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-primary font-medium">
                        Course Interest *
                      </Label>
                      <Select value={formData.course} onValueChange={(value) => handleInputChange('course', value)}>
                        <SelectTrigger className="border-primary/30 focus:border-primary">
                          <SelectValue placeholder="Select a course" />
                        </SelectTrigger>
                        <SelectContent className="bg-background border border-border">
                          {courses.map((course) => (
                            <SelectItem key={course} value={course}>
                              {course}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-primary font-medium">
                        Preferred Option *
                      </Label>
                      <Select value={formData.branch} onValueChange={(value) => handleInputChange('branch', value)}>
                        <SelectTrigger className="border-primary/30 focus:border-primary">
                          <SelectValue placeholder="Select an option" />
                        </SelectTrigger>
                        <SelectContent className="bg-background border border-border">
                          {branches.map((branch) => (
                            <SelectItem key={branch} value={branch}>
                              {branch}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-primary font-medium">
                      Additional Message
                    </Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Tell us about your goals, preferred timing, or any specific questions..."
                      rows={4}
                      className="border-primary/30 focus:border-primary"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-primary hover:opacity-90 text-primary-foreground"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Submit Enquiry
                      </>
                    )}
                  </Button>
                </form>
              </Card>
            </div>
          </div>

          {/* Map Section */}
          <div className={`mt-16 ${isVisible ? 'fade-in-up visible' : 'fade-in-up'}`} style={{ animationDelay: '0.6s' }}>
            <Card className="p-6 border-0 shadow-elegant">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-primary mb-2">Visit Our Center</h3>
                <p className="text-muted-foreground">
                  Find us easily at our convenient location on 60 Feet Road, Indore
                </p>
              </div>
              
              <div className="max-w-md mx-auto">
                <Card className="p-4 border-l-4 border-l-primary">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-primary mb-1">Our Location</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        60 Feet Road, Indore, Madhya Pradesh
                      </p>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => window.open('https://www.google.com/maps/search/60+feet+road+indore', '_blank')}
                        className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                      >
                        Get Directions
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;