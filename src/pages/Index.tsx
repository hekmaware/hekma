import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Phone, Mail, MapPin, Code, Smartphone, Cloud, Users, Award, Clock, MessageCircle, Share2 } from 'lucide-react';

// Import images
import hikmaLogo from '@/assets/hikma-logo.jpg';
import teamImage from '@/assets/team-work.jpg';
import webServicesImage from '@/assets/services-web.jpg';
import mobileServicesImage from '@/assets/services-mobile.jpg';
import enterpriseServicesImage from '@/assets/services-enterprise.jpg';

const Index = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all elements with animation classes
    const elements = document.querySelectorAll('.fade-in-up, .photo-reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-md z-50 border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img 
                src={hikmaLogo} 
                alt="HikmaWare Logo" 
                className="h-10 w-10 object-contain"
              />
              <div className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-amber-400 bg-clip-text text-transparent">
                HikmaWare
              </div>
            </div>
            <div className="hidden md:flex space-x-6">
              <button onClick={() => scrollToSection('introduction')} className="text-foreground hover:text-primary transition-colors">
                Accueil
              </button>
              <button onClick={() => scrollToSection('services')} className="text-foreground hover:text-amber-600 transition-colors">
                Services
              </button>
               <button onClick={() => scrollToSection('clients')} className="text-foreground hover:text-amber-600 transition-colors">
                 Nos Clients
               </button>
              <button onClick={() => scrollToSection('contact')} className="text-foreground hover:text-amber-600 transition-colors">
                Contact
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="introduction" className="pt-20 pb-16 bg-gradient-subtle overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
            <div className="fade-in-up space-y-8 max-w-4xl">
              <div className="space-y-6">
                {/* HikmaWare Logo */}
                <div className="flex justify-center mb-8">
                  <img 
                    src={hikmaLogo} 
                    alt="HikmaWare Logo" 
                    className="h-24 w-auto object-contain"
                  />
                </div>
                
                <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                  Solutions de 
                  <span className="bg-gradient-to-r from-amber-600 to-amber-400 bg-clip-text text-transparent">
                    {" "}Développement{" "}
                  </span>
                  Informatique
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-center">
                  Chez HikmaWare, nous transformons vos idées en solutions numériques innovantes. 
                  Développement web, mobile et logiciels d'entreprise avec l'excellence technique et la sagesse technologique.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => scrollToSection('contact')}
                  className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white h-14 px-8 text-lg"
                >
                  Nous contacter
                </Button>
                 <Button 
                   onClick={() => scrollToSection('clients')}
                   className="border-amber-500 text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20 h-14 px-8 text-lg"
                   variant="outline"
                 >
                   Voir nos clients
                 </Button>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600">5+</div>
                  <div className="text-sm text-muted-foreground">Années d'expérience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600">100+</div>
                  <div className="text-sm text-muted-foreground">Projets réalisés</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600">24h</div>
                  <div className="text-sm text-muted-foreground">Support technique</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

       {/* Clients Section */}
       <section id="clients" className="py-20 bg-gradient-subtle">
         <div className="container mx-auto px-4">
           <div className="text-center mb-16 fade-in-up">
             <h2 className="text-4xl font-bold text-foreground mb-4">
               Nos Clients de Confiance
             </h2>
             <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
               Des entreprises qui nous font confiance pour leurs projets de développement informatique
             </p>
           </div>

          {/* Clients Carousel */}
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll space-x-8">
              {/* First sequence */}
              <div className="flex-shrink-0 w-48 h-32 flex items-center justify-center">
                <img src="/agogo.jpg" alt="Agogo" className="h-24 w-24 rounded-full object-cover shadow-lg border border-border bg-white" />
              </div>
              <div className="flex-shrink-0 w-48 h-32 flex items-center justify-center">
                <img src="/leduo.jpg" alt="Le Duo" className="h-24 w-24 rounded-full object-cover shadow-lg border border-border bg-white" />
              </div>
              <div className="flex-shrink-0 w-48 h-32 flex items-center justify-center">
                <img src="/maisonrustique.jpg" alt="Maison Rustique" className="h-24 w-24 rounded-full object-cover shadow-lg border border-border bg-white" />
              </div>
              <div className="flex-shrink-0 w-48 h-32 flex items-center justify-center">
                <img src="/rooftop.jpg" alt="Rooftop" className="h-24 w-24 rounded-full object-cover shadow-lg border border-border bg-white" />
              </div>
              <div className="flex-shrink-0 w-48 h-32 flex items-center justify-center">
                <img src="/sixseven.jpg" alt="SixSeven" className="h-24 w-24 rounded-full object-cover shadow-lg border border-border bg-white" />
              </div>
              <div className="flex-shrink-0 w-48 h-32 flex items-center justify-center">
                <img src="/petsfamily.jpg" alt="Pets Family" className="h-24 w-24 rounded-full object-cover shadow-lg border border-border bg-white" />
              </div>

              {/* Duplicate for seamless loop */}
              <div className="flex-shrink-0 w-48 h-32 flex items-center justify-center">
                <img src="/agogo.jpg" alt="Agogo" className="h-24 w-24 rounded-full object-cover shadow-lg border border-border bg-white" />
              </div>
              <div className="flex-shrink-0 w-48 h-32 flex items-center justify-center">
                <img src="/leduo.jpg" alt="Le Duo" className="h-24 w-24 rounded-full object-cover shadow-lg border border-border bg-white" />
              </div>
              <div className="flex-shrink-0 w-48 h-32 flex items-center justify-center">
                <img src="/maisonrustique.jpg" alt="Maison Rustique" className="h-24 w-24 rounded-full object-cover shadow-lg border border-border bg-white" />
              </div>
            </div>
          </div>

           {/* Client Stats */}
           <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="fade-in-up">
              <div className="text-2xl font-bold text-amber-600 mb-2">100% de nos clients sont satisfaits</div>
            </div>
             <div className="fade-in-up">
               <div className="text-3xl font-bold text-amber-600 mb-2">98%</div>
               <div className="text-sm text-muted-foreground">Taux de satisfaction</div>
             </div>
             <div className="fade-in-up">
               <div className="text-3xl font-bold text-amber-600 mb-2">24h</div>
               <div className="text-sm text-muted-foreground">Support client</div>
             </div>
             <div className="fade-in-up">
               <div className="text-3xl font-bold text-amber-600 mb-2">5★</div>
               <div className="text-sm text-muted-foreground">Note moyenne</div>
             </div>
           </div>
         </div>
       </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Nos Services de Développement
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Une gamme complète de services pour répondre à tous vos besoins technologiques
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Web Development */}
            <Card className="service-card fade-in-up group">
              <div className="mb-6">
                <img 
                  src={webServicesImage} 
                  alt="Développement web" 
                  className="photo-hover rounded-lg w-full h-48 object-cover mb-4"
                />
                <div className="p-2">
                  <Code className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Développement Web
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Sites web responsives, applications web modernes et e-commerce performants.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Sites vitrines et portfolios</li>
                    <li>• Applications web sur mesure</li>
                    <li>• E-commerce et CMS</li>
                    <li>• Optimisation SEO</li>
                  </ul>
                </div>
              </div>
            </Card>

            {/* Mobile Development */}
            <Card className="service-card fade-in-up group">
              <div className="mb-6">
                <img 
                  src={mobileServicesImage} 
                  alt="Développement mobile" 
                  className="photo-hover rounded-lg w-full h-48 object-cover mb-4"
                />
                <div className="p-2">
                  <Smartphone className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Applications Mobiles
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Applications iOS et Android natives et cross-platform pour votre entreprise.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Applications natives iOS/Android</li>
                    <li>• Applications cross-platform</li>
                    <li>• Interface utilisateur intuitive</li>
                    <li>• Intégration API et services</li>
                  </ul>
                </div>
              </div>
            </Card>

            {/* Enterprise Solutions */}
            <Card className="service-card fade-in-up group">
              <div className="mb-6">
                <img 
                  src={enterpriseServicesImage} 
                  alt="Solutions d'entreprise" 
                  className="photo-hover rounded-lg w-full h-48 object-cover mb-4"
                />
                <div className="p-2">
                  <Cloud className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Solutions d'Entreprise
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Logiciels métier, systèmes de gestion et solutions cloud personnalisées.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• ERP et CRM sur mesure</li>
                    <li>• Migration vers le cloud</li>
                    <li>• Automatisation de processus</li>
                    <li>• Sécurité et maintenance</li>
                  </ul>
                </div>
              </div>
            </Card>

            {/* Social Media Management */}
            <Card className="service-card fade-in-up group">
              <div className="mb-6">
                <img 
                  src={webServicesImage} 
                  alt="Gestion des réseaux sociaux" 
                  className="photo-hover rounded-lg w-full h-48 object-cover mb-4"
                />
                <div className="p-2">
                  <Share2 className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Gestion des Réseaux Sociaux
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Stratégie et gestion complète de votre présence sur les réseaux sociaux pour maximiser votre visibilité.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Stratégie de contenu personnalisée</li>
                    <li>• Publication et planification</li>
                    <li>• Community management</li>
                    <li>• Analytics et reporting</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>

          {/* Team Section */}
          <div className="mt-20">
            <Card className="service-card fade-in-up">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="photo-reveal">
                  <img 
                    src={teamImage} 
                    alt="Notre équipe de développeurs" 
                    className="photo-hover rounded-xl w-full h-auto"
                  />
                </div>
                <div className="space-y-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Users className="h-8 w-8 text-primary" />
                    <h3 className="text-3xl font-bold text-foreground">
                      Notre Équipe d'Experts
                    </h3>
                  </div>
                  <p className="text-lg text-muted-foreground">
                    Une équipe passionnée de développeurs seniors spécialisés dans les technologies modernes.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <Award className="h-5 w-5 text-primary" />
                      <span className="text-muted-foreground">Certifications reconnues</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-primary" />
                      <span className="text-muted-foreground">Livraison dans les délais</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>



      {/* Footer */}
      <footer id="contact" className="bg-foreground text-background py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src={hikmaLogo} 
                  alt="HikmaWare Logo" 
                  className="h-8 w-8 object-contain"
                />
                <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent">
                  HikmaWare
                </h3>
              </div>
              <p className="text-background/80 mb-6 max-w-md">
                Votre partenaire de confiance pour tous vos projets de développement informatique. 
                Innovation, qualité et expertise technique avec la sagesse technologique à votre service.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4 text-amber-400">Contact</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-amber-400" />
                  <a 
                    href="tel:+21629173456" 
                    className="text-background/80 hover:text-amber-400 transition-colors"
                  >
                    +216 29 173 456
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-amber-400" />
                  <a 
                    href="mailto:contact@hekma.ovh" 
                    className="text-background/80 hover:text-amber-400 transition-colors"
                  >
                    contact@hekma.ovh
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <MessageCircle className="h-5 w-5 text-amber-400" />
                  <a 
                    href="https://wa.me/21629173456" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-background/80 hover:text-amber-400 transition-colors"
                  >
                    WhatsApp: +216 29 173 456
                  </a>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-amber-400 mt-1" />
                  <span className="text-background/80">
                    Tunis, Tunisia
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4 text-amber-400">Horaires</h4>
              <div className="space-y-2 text-background/80">
                <div>Lundi - Vendredi</div>
                <div className="font-medium">9h00 - 18h00</div>
                <div className="mt-4">Support technique</div>
                <div className="font-medium text-amber-400">24h/24 - 7j/7</div>
              </div>
            </div>
          </div>

          <div className="border-t border-background/20 mt-12 pt-8 text-center">
            <p className="text-background/60">
              © 2024 HikmaWare. Tous droits réservés. Développement informatique professionnel avec sagesse technologique.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;