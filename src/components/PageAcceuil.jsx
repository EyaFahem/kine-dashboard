import React, { useState } from 'react';
import { Activity, Eye, TrendingUp, ChevronDown, Star, MessageCircle } from 'lucide-react';

export default function LandingPage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Marie L.",
      role: "Patiente",
      avatar: "https://i.pravatar.cc/150?img=1",
      rating: 5,
      text: "KineIA a transformé ma rééducation. Les exercices personnalisés et l'analyse en temps réel m'ont permis de récupérer bien plus rapidement que prévu.",
      color: "bg-blue-50"
    },
    {
      name: "Pierre M.",
      role: "Patient",
      avatar: "https://i.pravatar.cc/150?img=12",
      rating: 5,
      text: "Incroyable précision dans l'analyse des mouvements. Le feedback instantané m'aide à corriger ma posture en temps réel.",
      color: "bg-green-50"
    },
    {
      name: "Dr. Sophie R.",
      role: "Kinésithérapeute",
      avatar: "https://i.pravatar.cc/150?img=5",
      rating: 5,
      text: "Un outil formidable pour le suivi de mes patients. Les rapports détaillés me permettent d'ajuster précisément les programmes de rééducation.",
      color: "bg-purple-50"
    }
  ];

  const features = [
    {
      icon: Eye,
      title: "Vision par IA",
      description: "Analyse précise de vos mouvements en temps réel grâce à notre technologie de vision artificielle avancée.",
      color: "bg-blue-500"
    },
    {
      icon: Activity,
      title: "Feedback instantané",
      description: "Corrections immédiates et conseils personnalisés pour optimiser chaque mouvement.",
      color: "bg-green-500"
    },
    {
      icon: TrendingUp,
      title: "Suivi intelligent",
      description: "Progression automatiquement analysée et rapports détaillés pour votre kinésithérapeute.",
      color: "bg-purple-500"
    }
  ];

  const steps = [
    {
      number: "1",
      title: "Inscription",
      description: "Créez votre compte et connectez-vous avec votre kinésithérapeute",
      color: "bg-blue-500"
    },
    {
      number: "2",
      title: "Configuration",
      description: "Votre programme personnalisé est créé selon vos besoins spécifiques",
      color: "bg-green-500"
    },
    {
      number: "3",
      title: "Rééducation",
      description: "Commencez vos exercices avec guidance IA et suivi professionnel",
      color: "bg-purple-500"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header / Navigation */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">KineIA</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#accueil" className="text-gray-700 hover:text-blue-600 transition-colors">Accueil</a>
              <a href="#apropos" className="text-gray-700 hover:text-blue-600 transition-colors">À propos</a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors">Services</a>
              <a href="#fitness" className="text-gray-700 hover:text-blue-600 transition-colors">Fitness</a>
              <a href="#tarifs" className="text-gray-700 hover:text-blue-600 transition-colors">Tarifs</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</a>
            </nav>

            {/* Buttons */}
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium">
                Connexion
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Inscription
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Badge */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <Activity className="w-4 h-4" />
              <span className="text-sm font-medium">Nouvelle technologie IA</span>
            </div>
          </div>

          {/* Main Title */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Révolutionnez votre
              <br />
              <span className="text-blue-300">rééducation</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              KineIA transforme la rééducation du bas du dos grâce à l'intelligence artificielle. 
              Exercices personnalisés, analyse en temps réel et suivi professionnel.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center justify-center gap-4 mb-16">
            <button className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-xl transition-all font-semibold text-lg">
              <Activity className="w-5 h-5" />
              Démarrer maintenant
            </button>
            <button className="flex items-center gap-2 px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all font-semibold text-lg">
              <Eye className="w-5 h-5" />
              Voir la démo
            </button>
          </div>

          {/* Scroll indicator */}
          <div className="flex justify-center animate-bounce">
            <ChevronDown className="w-8 h-8" />
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-400 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400 rounded-full blur-3xl opacity-20"></div>
      </section>

      {/* Technology Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Technologie de pointe</h2>
            <p className="text-xl text-gray-600">Découvrez comment notre IA révolutionne la rééducation</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Features List */}
            <div className="space-y-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className={`${feature.color} p-4 rounded-xl flex-shrink-0`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Dashboard Preview */}
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl overflow-hidden border-4 border-gray-700 transform rotate-2 hover:rotate-0 transition-transform">
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-8 mb-4">
                    <div className="w-32 h-48 mx-auto bg-orange-400/50 rounded-full relative">
                      <div className="absolute inset-0 border-4 border-cyan-400 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-gray-700 rounded-lg p-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mx-auto mb-2"></div>
                      <div className="h-2 bg-gray-600 rounded w-3/4 mx-auto"></div>
                    </div>
                    <div className="bg-gray-700 rounded-lg p-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full mx-auto mb-2"></div>
                      <div className="h-2 bg-gray-600 rounded w-3/4 mx-auto"></div>
                    </div>
                    <div className="bg-gray-700 rounded-lg p-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full mx-auto mb-2"></div>
                      <div className="h-2 bg-gray-600 rounded w-3/4 mx-auto"></div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-2xl opacity-20 -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Comment ça marche ?</h2>
            <p className="text-xl text-gray-600">Trois étapes simples pour commencer votre rééducation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-20 left-1/2 w-full h-1 bg-gradient-to-r from-gray-300 to-gray-200 -z-10"></div>
                )}
                
                <div className="text-center">
                  {/* Number Circle */}
                  <div className={`${step.color} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                    <span className="text-3xl font-bold text-white">{step.number}</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Témoignages patients</h2>
            <p className="text-xl text-gray-600">Découvrez l'expérience de nos utilisateurs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className={`${testimonial.color} rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-200`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-md"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-gray-700 italic leading-relaxed">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}