import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import hikmaLogo from '@/assets/hikma-logo.jpg';
import { 
  ExternalLink, 
  Github, 
  Monitor, 
  Smartphone, 
  Database, 
  Shield, 
  Zap,
  Star,
  Eye,
  Code2,
  Palette,
  Globe
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'pos' | 'website' | 'mobile' | 'enterprise';
  technologies: string[];
  features: string[];
  images: string[];
  liveUrl?: string;
  githubUrl?: string;
  status: 'completed' | 'in-progress' | 'planned';
  year: number;
  client?: string;
  duration?: string;
  teamSize?: number;
}

const projects: Project[] = [
  {
    id: 'hikma-pos',
    title: 'HIKMA-POS',
    description: 'Solution de caisse complète pour la gestion des ventes et inventaire',
    longDescription: 'HIKMA-POS est une solution de point de vente complète développée pour optimiser la gestion des ventes, l\'inventaire et la comptabilité des commerces. Le système offre une interface intuitive, une gestion multi-utilisateurs et des rapports détaillés en temps réel.',
    category: 'pos',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'TypeScript', 'Prisma', 'Stripe API'],
    features: [
      'Gestion des ventes en temps réel',
      'Inventaire automatique',
      'Rapports et analytics avancés',
      'Gestion multi-utilisateurs',
      'Intégration paiements',
      'Sauvegarde cloud automatique',
      'Interface responsive',
      'Support multi-langues'
    ],
    images: [
      '/placeholder-pos-1.jpg',
      '/placeholder-pos-2.jpg',
      '/placeholder-pos-3.jpg'
    ],
    liveUrl: 'https://hikma-pos.demo.com',
    status: 'completed',
    year: 2024,
    client: 'HikmaWare Solutions',
    duration: '6 mois',
    teamSize: 4
  },
  {
    id: 'sites-vitrine',
    title: 'Nos Sites Vitrine',
    description: 'Collection de sites vitrines modernes et performants',
    longDescription: 'Une collection de sites vitrines développés avec les dernières technologies web, optimisés pour le SEO et offrant une expérience utilisateur exceptionnelle. Chaque site est personnalisé selon les besoins spécifiques du client.',
    category: 'website',
    technologies: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Sanity CMS', 'Vercel'],
    features: [
      'Design responsive et moderne',
      'Optimisation SEO avancée',
      'Performance optimale',
      'CMS intégré',
      'Analytics détaillés',
      'Sécurité renforcée',
      'Maintenance simplifiée',
      'Support technique 24/7'
    ],
    images: [
      '/Maison Rustique _ Hébergement & Événements - Brave 2025-09-27 10-40-58.mp4',
      '/placeholder-website-2.jpg',
      '/placeholder-website-3.jpg'
    ],
    status: 'completed',
    year: 2024,
    client: 'Divers clients',
    duration: '2-4 semaines',
    teamSize: 2
  }
];

const PortfolioSection = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState('all');

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeTab);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'pos': return <Monitor className="h-5 w-5" />;
      case 'website': return <Globe className="h-5 w-5" />;
      case 'mobile': return <Smartphone className="h-5 w-5" />;
      case 'enterprise': return <Database className="h-5 w-5" />;
      default: return <Code2 className="h-5 w-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in-progress': return 'bg-yellow-500';
      case 'planned': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 fade-in-up">
          <div className="inline-flex items-center space-x-2 mb-4">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-amber-500"></div>
            <Star className="h-6 w-6 text-amber-500" />
            <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-amber-500"></div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Notre <span className="bg-gradient-to-r from-amber-600 to-amber-400 bg-clip-text text-transparent">Portfolio</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Découvrez nos projets phares qui démontrent notre expertise et notre passion pour l'excellence technique
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full max-w-2xl">
            <TabsList className="grid w-full grid-cols-5 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
              <TabsTrigger value="all" className="flex items-center space-x-2">
                <Code2 className="h-4 w-4" />
                <span className="hidden sm:inline">Tous</span>
              </TabsTrigger>
              <TabsTrigger value="pos" className="flex items-center space-x-2">
                <Monitor className="h-4 w-4" />
                <span className="hidden sm:inline">POS</span>
              </TabsTrigger>
              <TabsTrigger value="website" className="flex items-center space-x-2">
                <Globe className="h-4 w-4" />
                <span className="hidden sm:inline">Web</span>
              </TabsTrigger>
              <TabsTrigger value="mobile" className="flex items-center space-x-2">
                <Smartphone className="h-4 w-4" />
                <span className="hidden sm:inline">Mobile</span>
              </TabsTrigger>
              <TabsTrigger value="enterprise" className="flex items-center space-x-2">
                <Database className="h-4 w-4" />
                <span className="hidden sm:inline">Enterprise</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredProjects.map((project, index) => (
            <Card 
              key={project.id} 
              className="group fade-in-up hover:shadow-2xl transition-all duration-500 overflow-hidden bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-0"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                {project.images[0]?.endsWith('.mp4') ? (
                  <video 
                    src={project.images[0]} 
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    muted
                    loop
                    playsInline
                  />
                ) : (
                  <img 
                    src={project.images[0]} 
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 right-4">
                  <Badge className={`${getStatusColor(project.status)} text-white border-0`}>
                    {project.status === 'completed' ? 'Terminé' : 
                     project.status === 'in-progress' ? 'En cours' : 'Planifié'}
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex space-x-2">
                    {project.liveUrl && project.category === 'website' && (
                      <Button size="sm" variant="secondary" className="h-8">
                        <ExternalLink className="h-4 w-4 mr-1" />
                        Voir le projet
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button size="sm" variant="secondary" className="h-8">
                        <Github className="h-4 w-4 mr-1" />
                        Code
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  {getCategoryIcon(project.category)}
                  {project.id === 'hikma-pos' || project.id === 'sites-vitrine' ? (
                    <div className="flex items-center space-x-2">
                      <img 
                        src={hikmaLogo} 
                        alt="HikmaWare Logo" 
                        className="h-6 w-6 object-contain"
                      />
                      <h3 className="text-xl font-bold text-foreground group-hover:text-amber-600 transition-colors">
                        {project.title}
                      </h3>
                    </div>
                  ) : (
                    <h3 className="text-xl font-bold text-foreground group-hover:text-amber-600 transition-colors">
                      {project.title}
                    </h3>
                  )}
                </div>
                
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{project.technologies.length - 3}
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{project.year}</span>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setSelectedProject(project)}
                        className="group-hover:bg-amber-50 group-hover:border-amber-300 group-hover:text-amber-700 dark:group-hover:bg-amber-900/20 dark:group-hover:border-amber-600 dark:group-hover:text-amber-300"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Voir plus
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="text-2xl font-bold flex items-center space-x-3">
                          {getCategoryIcon(project.category)}
                          {project.id === 'hikma-pos' || project.id === 'sites-vitrine' ? (
                            <div className="flex items-center space-x-3">
                              <img 
                                src={hikmaLogo} 
                                alt="HikmaWare Logo" 
                                className="h-8 w-8 object-contain"
                              />
                              <span>{project.title}</span>
                            </div>
                          ) : (
                            <span>{project.title}</span>
                          )}
                        </DialogTitle>
                      </DialogHeader>
                      
                      <div className="space-y-6">
                        {/* Project Images */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {project.images.map((image, idx) => (
                            image?.endsWith('.mp4') ? (
                              <video 
                                key={idx}
                                src={image} 
                                className="rounded-lg shadow-lg w-full h-48 object-cover"
                                controls
                                muted
                                loop
                                playsInline
                              />
                            ) : (
                              <img 
                                key={idx}
                                src={image} 
                                alt={`${project.title} - Screenshot ${idx + 1}`}
                                className="rounded-lg shadow-lg w-full h-48 object-cover"
                              />
                            )
                          ))}
                        </div>

                        {/* Project Details */}
                        <div className="space-y-4">
                          <p className="text-lg text-muted-foreground">
                            {project.longDescription}
                          </p>

                          <div className="grid md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="font-semibold mb-3 flex items-center">
                                <Zap className="h-5 w-5 mr-2 text-amber-500" />
                                Fonctionnalités
                              </h4>
                              <ul className="space-y-2">
                                {project.features.map((feature, idx) => (
                                  <li key={idx} className="flex items-start space-x-2">
                                    <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0" />
                                    <span className="text-sm text-muted-foreground">{feature}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="font-semibold mb-3 flex items-center">
                                <Code2 className="h-5 w-5 mr-2 text-amber-500" />
                                Technologies
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {project.technologies.map((tech) => (
                                  <Badge key={tech} variant="outline" className="text-xs">
                                    {tech}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Project Info */}
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-amber-600">{project.year}</div>
                              <div className="text-sm text-muted-foreground">Année</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-amber-600">{project.duration}</div>
                              <div className="text-sm text-muted-foreground">Durée</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-amber-600">{project.teamSize}</div>
                              <div className="text-sm text-muted-foreground">Équipe</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-amber-600">{project.client}</div>
                              <div className="text-sm text-muted-foreground">Client</div>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex space-x-4 pt-4">
                            {project.liveUrl && project.category === 'website' && (
                              <Button asChild className="flex-1">
                                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="h-4 w-4 mr-2" />
                                  Voir le projet
                                </a>
                              </Button>
                            )}
                            {project.githubUrl && (
                              <Button variant="outline" asChild className="flex-1">
                                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                  <Github className="h-4 w-4 mr-2" />
                                  Code source
                                </a>
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto p-8 bg-gradient-to-r from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 border-amber-200 dark:border-amber-700">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Intéressé par nos projets ?
            </h3>
            <p className="text-muted-foreground mb-6">
              Découvrez comment nous pouvons transformer vos idées en solutions numériques innovantes
            </p>
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white"
            >
              <Palette className="h-5 w-5 mr-2" />
              Démarrer votre projet
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
