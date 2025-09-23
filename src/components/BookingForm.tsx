import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { BookingCalendar } from './BookingCalendar';
import { useToast } from '@/hooks/use-toast';

interface BookingFormData {
  firstName: string;
  lastName: string;
  contact: string;
  reservationType: 'online' | 'in-person';
  selectedDate: Date | undefined;
}

export const BookingForm: React.FC = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<BookingFormData>({
    firstName: '',
    lastName: '',
    contact: '',
    reservationType: 'online',
    selectedDate: undefined
  });

  // Dates déjà réservées (exemple)
  const bookedDates = [
    new Date(2024, 11, 15), // 15 décembre 2024
    new Date(2024, 11, 22), // 22 décembre 2024
    new Date(2024, 11, 29), // 29 décembre 2024
  ];

  const handleInputChange = (field: keyof BookingFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleDateSelect = (date: Date | undefined) => {
    setFormData(prev => ({
      ...prev,
      selectedDate: date
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.lastName || !formData.contact || !formData.selectedDate) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs requis.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Réservation confirmée!",
      description: `Votre rendez-vous ${formData.reservationType === 'online' ? 'en ligne' : 'en présentiel'} est prévu le ${formData.selectedDate.toLocaleDateString('fr-FR')}.`,
    });

    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      contact: '',
      reservationType: 'online',
      selectedDate: undefined
    });
  };

  return (
    <section id="reservation" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 fade-in-up">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Réservez votre rendez-vous
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Planifiez une consultation pour discuter de votre projet
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Calendrier */}
          <div className="fade-in-up">
            <BookingCalendar 
              selectedDate={formData.selectedDate}
              onDateSelect={handleDateSelect}
              bookedDates={bookedDates}
            />
          </div>

          {/* Formulaire */}
          <Card className="p-8 service-card fade-in-up">
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Informations de contact
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Prénom *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    placeholder="Votre prénom"
                    className="border-border focus:border-primary focus:ring-primary/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Nom *</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    placeholder="Votre nom"
                    className="border-border focus:border-primary focus:ring-primary/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact">Email ou Téléphone *</Label>
                <Input
                  id="contact"
                  value={formData.contact}
                  onChange={(e) => handleInputChange('contact', e.target.value)}
                  placeholder="votre.email@exemple.com ou +33 6 12 34 56 78"
                  className="border-border focus:border-primary focus:ring-primary/20"
                />
              </div>

              <div className="space-y-4">
                <Label>Type de consultation *</Label>
                <RadioGroup 
                  value={formData.reservationType} 
                  onValueChange={(value: 'online' | 'in-person') => 
                    handleInputChange('reservationType', value)
                  }
                  className="flex flex-col space-y-3"
                >
                  <div className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:border-primary/50 transition-colors">
                    <RadioGroupItem value="online" id="online" className="text-primary" />
                    <Label htmlFor="online" className="flex-1 cursor-pointer">
                      Consultation en ligne
                      <span className="block text-sm text-muted-foreground">
                        Vidéoconférence via Teams/Zoom
                      </span>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:border-primary/50 transition-colors">
                    <RadioGroupItem value="in-person" id="in-person" className="text-primary" />
                    <Label htmlFor="in-person" className="flex-1 cursor-pointer">
                      Rendez-vous en présentiel
                      <span className="block text-sm text-muted-foreground">
                        Dans nos bureaux
                      </span>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <Button 
                type="submit" 
                className="w-full btn-gold h-12 text-lg"
                disabled={!formData.selectedDate}
              >
                Confirmer la réservation
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};