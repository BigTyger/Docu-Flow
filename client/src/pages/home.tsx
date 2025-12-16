import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { contactFormSchema, type ContactFormData } from "@shared/schema";
import { Phone, MapPin, Building2, Home, Compass, PenTool, Leaf, Wrench, ChevronDown, ChevronLeft, ChevronRight, X, Quote, Send, Loader2, FileText, Mail, Download, Clock, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import logoImage from "@assets/generated_images/professional_la_architecture_firm_logo.png";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

import heroImage from "@assets/generated_images/modern_skyscraper_hero_image.png";
import residentialImage from "@assets/generated_images/luxury_residential_architecture.png";
import commercialImage from "@assets/generated_images/commercial_office_building.png";
import interiorImage from "@assets/generated_images/luxury_interior_design.png";
import urbanImage from "@assets/generated_images/urban_planning_rendering.png";
import sustainableImage from "@assets/generated_images/sustainable_green_building.png";
import museumImage from "@assets/generated_images/museum_architectural_design.png";
import waterfrontImage from "@assets/generated_images/waterfront_residential_complex.png";
import penthouseImage from "@assets/generated_images/luxury_penthouse_terrace_pool.png";
import museumInteriorImage from "@assets/generated_images/contemporary_museum_interior_spiral.png";
import beachfrontImage from "@assets/generated_images/beachfront_villa_cantilever_design.png";
import corporateHqImage from "@assets/generated_images/futuristic_corporate_headquarters_building.png";
import hotelLobbyImage from "@assets/generated_images/luxury_hotel_lobby_atrium.png";
import hillsideImage from "@assets/generated_images/hillside_cantilever_residence_sunset.png";

import stockTeam1 from "@assets/stock_images/professional_busines_45df4515.jpg";
import stockTeam2 from "@assets/stock_images/female_business_prof_8e724ab5.jpg";
import stockTeam3 from "@assets/stock_images/male_architect_engin_23d5f90e.jpg";
import stockTeam4 from "@assets/stock_images/female_business_prof_3725fa31.jpg";
import stockTeam5 from "@assets/stock_images/professional_busines_9c6600d1.jpg";
import stockTeam6 from "@assets/stock_images/female_business_prof_2ce8cdb9.jpg";
import stockTeam7 from "@assets/stock_images/male_architect_engin_b1afd133.jpg";
import stockTeam8 from "@assets/stock_images/female_business_prof_0862ae5e.jpg";
import stockTeam9 from "@assets/stock_images/professional_busines_95ca58bd.jpg";
import stockTeam10 from "@assets/stock_images/female_business_prof_8867df09.jpg";
import stockTeam11 from "@assets/stock_images/male_architect_engin_ab8b7dc8.jpg";
import stockTeam12 from "@assets/stock_images/female_business_prof_d4d61539.jpg";
import stockTeam13 from "@assets/stock_images/professional_busines_1bc4f6b1.jpg";
import stockTeam14 from "@assets/stock_images/female_business_prof_a6737017.jpg";
import stockTeam15 from "@assets/stock_images/male_architect_engin_1269f5a8.jpg";
import stockTeam16 from "@assets/stock_images/female_business_prof_a3c4df61.jpg";
import darkLogo from "@assets/generated_images/la_monogram_logo_black_background.png";

const PHONE_NUMBER = "817-357-8105";
const PHONE_LINK = `tel:+1${PHONE_NUMBER.replace(/-/g, "")}`;
const EMAIL_ADDRESS = "support@lannylernerthearchitech.com";
const EMAIL_LINK = `mailto:${EMAIL_ADDRESS}`;

const galleryImages = [
  { src: residentialImage, alt: "Luxury Residential Architecture" },
  { src: commercialImage, alt: "Commercial Office Building" },
  { src: interiorImage, alt: "Luxury Interior Design" },
  { src: urbanImage, alt: "Urban Master Planning" },
  { src: sustainableImage, alt: "Sustainable Green Building" },
  { src: museumImage, alt: "Museum Architectural Design" },
  { src: waterfrontImage, alt: "Waterfront Residential Complex" },
  { src: penthouseImage, alt: "Luxury Penthouse Terrace" },
  { src: museumInteriorImage, alt: "Contemporary Museum Interior" },
  { src: beachfrontImage, alt: "Beachfront Villa Design" },
  { src: corporateHqImage, alt: "Futuristic Corporate Headquarters" },
  { src: hotelLobbyImage, alt: "Luxury Hotel Lobby" },
  { src: hillsideImage, alt: "Hillside Cantilever Residence" },
];

const services = [
  { icon: Home, title: "Residential Architecture", description: "Custom luxury homes and residential developments designed for modern living." },
  { icon: Building2, title: "Commercial Architecture", description: "Corporate headquarters, office buildings, and retail spaces that inspire." },
  { icon: Compass, title: "Urban Planning", description: "Master-planned communities and urban developments that shape cities." },
  { icon: PenTool, title: "Interior Design", description: "Sophisticated interior spaces that blend form and function seamlessly." },
  { icon: Leaf, title: "Sustainable Architecture", description: "Eco-friendly designs that minimize environmental impact." },
  { icon: Wrench, title: "Renovation & Remodeling", description: "Transforming existing spaces into modern architectural marvels." },
];

const teamMembers = [
  { image: stockTeam1, name: "Jonathan Lerner", title: "Principal Architect & Founder", bio: "Jonathan founded the firm with a vision to create architecture that inspires and endures. His designs have been featured in Architectural Digest and won numerous national awards.", experience: 28, specialties: ["High-Rise Design", "Sustainable Architecture", "Urban Development"] },
  { image: stockTeam2, name: "Sarah Mitchell", title: "Senior Partner", bio: "Sarah brings over two decades of experience in commercial and residential architecture. She leads our New York office and oversees major client relationships.", experience: 22, specialties: ["Commercial Architecture", "Client Relations", "Project Leadership"] },
  { image: stockTeam3, name: "Michael Chen", title: "Lead Architect", bio: "Michael specializes in innovative structural solutions and has led the design of several award-winning commercial buildings across the East Coast.", experience: 15, specialties: ["Structural Innovation", "Commercial Design", "LEED Certification"] },
  { image: stockTeam4, name: "Emily Rodriguez", title: "Senior Urban Planner", bio: "Emily transforms communities through thoughtful urban planning. Her master plans have revitalized neighborhoods in major cities across America.", experience: 18, specialties: ["Master Planning", "Community Development", "Zoning Strategy"] },
  { image: stockTeam5, name: "Robert Davidson", title: "Structural Engineer", bio: "Robert ensures every design is structurally sound and innovative. His engineering solutions enable ambitious architectural visions to become reality.", experience: 20, specialties: ["Structural Analysis", "Foundation Design", "Seismic Engineering"] },
  { image: stockTeam6, name: "Jessica Park", title: "Interior Architect", bio: "Jessica creates interior spaces that seamlessly blend aesthetics with functionality. Her work spans luxury residences to corporate headquarters.", experience: 12, specialties: ["Interior Design", "Space Planning", "Material Selection"] },
  { image: stockTeam7, name: "David Thompson", title: "Project Manager", bio: "David ensures every project is delivered on time and within budget. His meticulous approach has earned the trust of clients nationwide.", experience: 16, specialties: ["Project Coordination", "Budget Management", "Timeline Optimization"] },
  { image: stockTeam8, name: "Amanda Green", title: "Sustainability Consultant", bio: "Amanda leads our green building initiatives, helping clients achieve environmental certifications while reducing operational costs.", experience: 10, specialties: ["LEED Certification", "Energy Efficiency", "Sustainable Materials"] },
  { image: stockTeam9, name: "Kevin Yamamoto", title: "Design Director", bio: "Kevin oversees the creative direction of all projects, ensuring each design reflects our commitment to innovation and timeless aesthetics.", experience: 14, specialties: ["Design Leadership", "3D Visualization", "Concept Development"] },
  { image: stockTeam10, name: "Victoria Williams", title: "Creative Director", bio: "Victoria brings artistic vision to architectural projects, bridging the gap between conceptual design and practical implementation.", experience: 17, specialties: ["Creative Strategy", "Brand Architecture", "Visual Identity"] },
  { image: stockTeam11, name: "Carlos Martinez", title: "Construction Manager", bio: "Carlos oversees construction phases, ensuring quality craftsmanship and adherence to architectural specifications on every project.", experience: 19, specialties: ["Construction Oversight", "Quality Control", "Contractor Relations"] },
  { image: stockTeam12, name: "Rachel Foster", title: "Landscape Architect", bio: "Rachel integrates natural elements into our designs, creating outdoor spaces that complement and enhance the built environment.", experience: 11, specialties: ["Landscape Design", "Environmental Planning", "Outdoor Living Spaces"] },
  { image: stockTeam13, name: "William Harper", title: "Planning Consultant", bio: "William navigates complex regulatory environments, securing approvals and permits for projects of all scales and complexities.", experience: 21, specialties: ["Regulatory Compliance", "Permit Acquisition", "Municipal Relations"] },
  { image: stockTeam14, name: "Nicole Zhang", title: "Technical Architect", bio: "Nicole bridges design and engineering, producing technical drawings and specifications that bring architectural visions to life.", experience: 9, specialties: ["Technical Documentation", "BIM Modeling", "Construction Documents"] },
  { image: stockTeam15, name: "James Wilson", title: "Associate Architect", bio: "James supports senior architects on complex projects, bringing fresh perspectives and innovative solutions to design challenges.", experience: 6, specialties: ["Residential Design", "3D Rendering", "Client Presentations"] },
  { image: stockTeam16, name: "Catherine Brooks", title: "Client Relations Director", bio: "Catherine ensures every client receives personalized attention and exceptional service throughout their architectural journey with us.", experience: 13, specialties: ["Client Communication", "Project Onboarding", "Relationship Management"] },
];

const testimonials = [
  {
    quote: "LannyLernerthearchitech transformed our vision into an architectural masterpiece. Their attention to detail and innovative approach exceeded all our expectations.",
    author: "Margaret Sullivan",
    title: "CEO, Sullivan Enterprises",
    location: "New York, NY"
  },
  {
    quote: "Working with this team was an absolute pleasure. They delivered a sustainable commercial building that has become a landmark in our community.",
    author: "Richard Hayes",
    title: "Director, Hayes Development Group",
    location: "Minneapolis, MN"
  },
  {
    quote: "From concept to completion, the professionalism and creativity of LannyLernerthearchitech made our dream home a reality. We couldn't be happier.",
    author: "Jennifer & Marcus Chen",
    title: "Homeowners",
    location: "San Francisco, CA"
  },
  {
    quote: "Their urban planning expertise helped us revitalize an entire neighborhood. The transformation has been nothing short of remarkable.",
    author: "David Mitchell",
    title: "City Planning Commissioner",
    location: "Austin, TX"
  },
  {
    quote: "The renovation of our historic building seamlessly blended modern functionality with classic architecture. Truly exceptional work.",
    author: "Patricia Williams",
    title: "President, Williams Foundation",
    location: "Boston, MA"
  }
];

function useScrollAnimation() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
    >
      {children}
    </div>
  );
}

function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      <div className={`relative z-10 text-center px-4 max-w-4xl mx-auto transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
          LannyLernerthearchitech
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-10 font-light tracking-wide">
          Designing Iconic Spaces Across America
        </p>
        <Button
          size="lg"
          asChild
          className="bg-white/10 backdrop-blur-md border border-white/30 text-white text-lg px-8 py-6 rounded-md transition-all duration-300"
          data-testid="button-call-hero"
        >
          <a href={PHONE_LINK} className="flex items-center gap-3">
            <Phone className="w-5 h-5" />
            <span className="font-semibold">Call Now: {PHONE_NUMBER}</span>
          </a>
        </Button>
      </div>

      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 animate-bounce cursor-pointer"
        aria-label="Scroll to learn more"
        data-testid="button-scroll-down"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Architecture That Inspires
              </h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  LannyLernerthearchitech is a nationwide architectural firm with offices in 
                  <span className="text-foreground font-medium"> New York</span> and 
                  <span className="text-foreground font-medium"> Minnesota</span>, delivering 
                  modern, sustainable, and luxury architectural solutions across all 50 states.
                </p>
                <p>
                  Our designs blend innovation, functionality, and timeless aesthetics. From 
                  iconic skyscrapers to intimate residential spaces, we create environments 
                  that elevate the human experience.
                </p>
                <p>
                  With decades of combined expertise and a passion for architectural excellence, 
                  our team transforms visions into reality, one project at a time.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <Button asChild data-testid="button-call-about">
                  <a href={PHONE_LINK} className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Discuss Your Project
                  </a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src={commercialImage}
                alt="Modern Commercial Architecture"
                className="rounded-md shadow-2xl w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -left-6 bg-card border border-card-border p-6 rounded-md shadow-lg hidden md:block">
                <p className="text-3xl font-display font-bold text-foreground">50+</p>
                <p className="text-muted-foreground text-sm">States Served</p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function GallerySection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "ArrowRight") goToNext();
      if (e.key === "Escape") closeLightbox();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, goToPrevious, goToNext]);

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Our Portfolio
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Explore our diverse collection of architectural achievements spanning residential, 
              commercial, and urban developments.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <AnimatedSection key={index}>
              <div
                className="group relative overflow-hidden rounded-md aspect-[4/3] cursor-pointer"
                onClick={() => openLightbox(index)}
                data-testid={`gallery-image-${index}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-medium text-sm">{image.alt}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-black/95 border-none">
          <VisuallyHidden>
            <DialogTitle>Gallery Image Viewer</DialogTitle>
          </VisuallyHidden>
          <div className="relative flex items-center justify-center h-[90vh]">
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-50 text-white/80 hover:text-white transition-colors"
              aria-label="Close lightbox"
              data-testid="button-lightbox-close"
            >
              <X className="w-8 h-8" />
            </button>

            <button
              onClick={goToPrevious}
              className="absolute left-4 z-50 text-white/80 hover:text-white transition-colors p-2"
              aria-label="Previous image"
              data-testid="button-lightbox-prev"
            >
              <ChevronLeft className="w-10 h-10" />
            </button>

            <img
              src={galleryImages[currentIndex].src}
              alt={galleryImages[currentIndex].alt}
              className="max-w-full max-h-full object-contain"
              data-testid="lightbox-image"
            />

            <button
              onClick={goToNext}
              className="absolute right-4 z-50 text-white/80 hover:text-white transition-colors p-2"
              aria-label="Next image"
              data-testid="button-lightbox-next"
            >
              <ChevronRight className="w-10 h-10" />
            </button>

            <div className="absolute bottom-6 left-0 right-0 text-center">
              <p className="text-white font-medium text-lg">{galleryImages[currentIndex].alt}</p>
              <p className="text-white/60 text-sm mt-1">
                {currentIndex + 1} / {galleryImages.length}
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}

function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              What Our Clients Say
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Trusted by industry leaders and homeowners alike across the nation.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="bg-card border border-card-border rounded-md p-8 md:p-12 text-center relative overflow-hidden">
              <Quote className="w-12 h-12 text-primary/20 absolute top-6 left-6" />
              
              <div className="relative z-10">
                <p className="text-lg md:text-xl lg:text-2xl text-foreground leading-relaxed mb-8 font-serif italic">
                  "{testimonials[currentIndex].quote}"
                </p>
                
                <div>
                  <p className="font-semibold text-foreground text-lg">
                    {testimonials[currentIndex].author}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {testimonials[currentIndex].title}
                  </p>
                  <p className="text-muted-foreground/60 text-sm mt-1">
                    {testimonials[currentIndex].location}
                  </p>
                </div>
              </div>

              <Quote className="w-12 h-12 text-primary/20 absolute bottom-6 right-6 rotate-180" />
            </div>

            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    index === currentIndex ? "bg-primary w-8" : "bg-muted-foreground/30"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                  data-testid={`testimonial-dot-${index}`}
                />
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive architectural services tailored to bring your vision to life.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <AnimatedSection key={index}>
              <Card
                className="p-6 h-full hover-elevate transition-all duration-300 cursor-default"
                data-testid={`service-card-${index}`}
              >
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  const [selectedMember, setSelectedMember] = useState<typeof teamMembers[0] | null>(null);

  return (
    <section id="team" className="py-20 md:py-28 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A talented collective of architects, designers, and planners dedicated to 
              creating exceptional spaces.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {teamMembers.map((member, index) => (
            <AnimatedSection key={index}>
              <div
                className="group text-center cursor-pointer"
                onClick={() => setSelectedMember(member)}
                data-testid={`team-member-${index}`}
              >
                <div className="relative mb-3 overflow-hidden rounded-md aspect-square">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="font-semibold text-foreground text-sm md:text-base truncate">
                  {member.name}
                </h3>
                <p className="text-muted-foreground text-xs md:text-sm truncate">
                  {member.title}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedMember} onOpenChange={(open) => !open && setSelectedMember(null)}>
        <DialogContent className="max-w-2xl" data-testid="dialog-team-member">
          <DialogTitle className="sr-only">
            {selectedMember?.name} Profile
          </DialogTitle>
          <DialogDescription className="sr-only">
            View the full profile of {selectedMember?.name} including their bio, experience, and specialties.
          </DialogDescription>
          {selectedMember && (
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <img
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  className="w-40 h-40 md:w-48 md:h-48 rounded-md object-cover mx-auto"
                  data-testid="img-team-member-profile"
                />
              </div>
              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-foreground" data-testid="text-team-member-name">
                    {selectedMember.name}
                  </h3>
                  <p className="text-primary font-medium" data-testid="text-team-member-title">
                    {selectedMember.title}
                  </p>
                </div>
                
                <p className="text-muted-foreground leading-relaxed" data-testid="text-team-member-bio">
                  {selectedMember.bio}
                </p>
                
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4 text-primary" />
                  <span data-testid="text-team-member-experience">{selectedMember.experience} Years of Experience</span>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">Specialties</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedMember.specialties.map((specialty, idx) => (
                      <Badge key={idx} variant="secondary" data-testid={`badge-specialty-${idx}`}>
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function LocationsSection() {
  return (
    <section id="locations" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Our Locations
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Strategically positioned to serve clients across the nation.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="p-8 text-center" data-testid="location-new-york">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                New York
              </h3>
              <p className="text-muted-foreground">
                East Coast Headquarters
              </p>
            </Card>

            <Card className="p-8 text-center" data-testid="location-minnesota">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                Minnesota
              </h3>
              <p className="text-muted-foreground">
                Midwest Regional Office
              </p>
            </Card>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-3 bg-muted/50 px-6 py-4 rounded-md">
              <Building2 className="w-6 h-6 text-primary" />
              <span className="text-lg font-medium text-foreground">
                Serving Clients Across All 50 U.S. States
              </span>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function ContactSection() {
  const { toast } = useToast();
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      address: "",
      message: "",
      phone: "",
      email: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. We'll get back to you shortly.",
      });
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to send message",
        description: error.message || "Please try again or call us directly.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    mutation.mutate(data);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Fill out the form below and our team will get back to you within 24 hours.
              Or call us directly for immediate assistance.
            </p>
            
            <div className="mt-6">
              <a
                href={PHONE_LINK}
                className="inline-flex items-center gap-2 text-xl md:text-2xl font-display font-bold text-primary transition-colors"
                data-testid="link-phone-contact"
              >
                <Phone className="w-6 h-6" />
                {PHONE_NUMBER}
              </a>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <Card className="p-6 md:p-8">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    placeholder="John Smith"
                    {...form.register("name")}
                    data-testid="input-name"
                  />
                  {form.formState.errors.name && (
                    <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    {...form.register("email")}
                    data-testid="input-email"
                  />
                  {form.formState.errors.email && (
                    <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    {...form.register("phone")}
                    data-testid="input-phone"
                  />
                  {form.formState.errors.phone && (
                    <p className="text-sm text-destructive">{form.formState.errors.phone.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    placeholder="123 Main St, City, State"
                    {...form.register("address")}
                    data-testid="input-address"
                  />
                  {form.formState.errors.address && (
                    <p className="text-sm text-destructive">{form.formState.errors.address.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Your Message</Label>
                <Textarea
                  id="message"
                  placeholder="Tell us about your project..."
                  rows={5}
                  {...form.register("message")}
                  data-testid="input-message"
                />
                {form.formState.errors.message && (
                  <p className="text-sm text-destructive">{form.formState.errors.message.message}</p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <Button
                  type="submit"
                  size="lg"
                  disabled={mutation.isPending}
                  className="w-full sm:w-auto px-8"
                  data-testid="button-submit-contact"
                >
                  {mutation.isPending ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  asChild
                  className="w-full sm:w-auto"
                  data-testid="button-call-contact"
                >
                  <a href={PHONE_LINK} className="flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    Call Now
                  </a>
                </Button>
              </div>
            </form>
          </Card>
        </AnimatedSection>
      </div>
    </section>
  );
}

function BusinessCardSection() {
  const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = darkLogo;
    link.download = 'lannylernerthearchitech-business-card.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="business-card" className="py-20 md:py-28 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Our Business Card
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Connect with us and keep our contact information handy. Click or hover to flip the card.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="flex flex-col items-center gap-8">
            <div 
              className="relative cursor-pointer"
              style={{ perspective: "1000px" }}
              onClick={() => setIsFlipped(!isFlipped)}
              onMouseEnter={() => setIsFlipped(true)}
              onMouseLeave={() => setIsFlipped(false)}
              data-testid="business-card-container"
            >
              <div
                ref={cardRef}
                className="relative w-[350px] h-[200px] sm:w-[400px] sm:h-[230px] transition-transform duration-700"
                style={{
                  transformStyle: "preserve-3d",
                  transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)"
                }}
              >
                <div 
                  className="absolute inset-0 rounded-md shadow-xl bg-gradient-to-br from-gray-900 to-gray-800 p-6 flex flex-col justify-between"
                  style={{ backfaceVisibility: "hidden" }}
                  data-testid="business-card-front"
                >
                  <div className="flex items-start gap-4">
                    <img 
                      src={darkLogo} 
                      alt="Company Logo" 
                      className="w-16 h-16 rounded-md object-cover"
                    />
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        LannyLernerthearchitech
                      </h3>
                      <p className="text-gray-300 text-sm mt-1">
                        Designing Iconic Spaces Across America
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-1 bg-primary rounded-full" />
                    <p className="text-gray-400 text-xs">Architecture & Design Excellence</p>
                  </div>
                </div>

                <div 
                  className="absolute inset-0 rounded-md shadow-xl bg-white p-4 flex"
                  style={{ 
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)"
                  }}
                  data-testid="business-card-back"
                >
                  <div className="flex-1 flex flex-col justify-between text-gray-800">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium">{PHONE_NUMBER}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-primary" />
                        <span className="text-xs">{EMAIL_ADDRESS}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-gray-500 font-medium">Office Locations:</p>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-primary" />
                        <span className="text-xs">New York</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-primary" />
                        <span className="text-xs">Minnesota</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-center justify-center pl-3 border-l border-gray-200">
                    <img 
                      src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://lannylernerthearchitech.com"
                      alt="QR Code"
                      className="w-24 h-24"
                      data-testid="img-qr-code"
                    />
                    <p className="text-xs text-gray-500 mt-1">Scan to visit</p>
                  </div>
                </div>
              </div>
            </div>

            <Button
              onClick={handleDownload}
              variant="outline"
              className="flex items-center gap-2"
              data-testid="button-download-business-card"
            >
              <Download className="w-4 h-4" />
              Download Business Card
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function FreeQuoteSection() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-16 md:py-20 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <FileText className="w-12 h-12 mx-auto mb-4 opacity-90" />
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Get Your Free Quote Today
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Ready to bring your architectural vision to life? Contact us for a complimentary 
            consultation and project estimate. No obligation, just expert guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              variant="secondary"
              onClick={scrollToContact}
              className="px-8"
              data-testid="button-free-quote"
            >
              <FileText className="w-5 h-5 mr-2" />
              Request Free Quote
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-primary-foreground/30 text-primary-foreground bg-transparent px-8"
              data-testid="button-call-free-quote"
            >
              <a href={PHONE_LINK} className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Call {PHONE_NUMBER}
              </a>
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 bg-card border-t border-card-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center">
          <div className="bg-white dark:bg-white/95 p-3 rounded-md mb-4 shadow-sm">
            <img
              src={logoImage}
              alt="LannyLernerthearchitech Logo"
              className="h-16 w-16 rounded-md object-contain"
              style={{ mixBlendMode: "multiply" }}
              data-testid="img-footer-logo"
            />
          </div>
          <h3 className="font-display text-xl font-bold text-foreground mb-2">
            LannyLernerthearchitech
          </h3>
          <p className="text-muted-foreground text-sm mb-4">
            Architecture Services Nationwide
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
            <a
              href={PHONE_LINK}
              className="text-muted-foreground text-sm flex items-center gap-2"
              data-testid="link-phone-footer"
            >
              <Phone className="w-4 h-4" />
              {PHONE_NUMBER}
            </a>
            <a
              href={EMAIL_LINK}
              className="text-muted-foreground text-sm flex items-center gap-2"
              data-testid="link-email-footer"
            >
              <Mail className="w-4 h-4" />
              {EMAIL_ADDRESS}
            </a>
          </div>
          
          <div className="mb-6">
            <a
              href="https://www.bbb.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white p-3 rounded-md shadow-sm"
              data-testid="link-bbb-badge"
            >
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd66Attxejk5EuZhvIc6brde9KKcMBHCaE5WMkB1mzXjkO0Ts57bZdqcI-&s=10"
                alt="BBB Accredited Business"
                className="h-12 w-auto"
              />
            </a>
          </div>
          
          <p className="text-muted-foreground/60 text-xs">
            &copy; 2025 LannyLernerthearchitech. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function MobileCallButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <a
      href={PHONE_LINK}
      className={`fixed bottom-6 right-6 z-50 md:hidden flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-full shadow-lg transition-all duration-300 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
      }`}
      data-testid="button-call-mobile-sticky"
    >
      <Phone className="w-5 h-5" />
      <span className="font-semibold">Call Now</span>
    </a>
  );
}

export default function HomePage() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <AboutSection />
      <GallerySection />
      <ServicesSection />
      <TestimonialsSection />
      <TeamSection />
      <LocationsSection />
      <BusinessCardSection />
      <FreeQuoteSection />
      <ContactSection />
      <Footer />
      <MobileCallButton />
    </div>
  );
}
