import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Store, RotateCcw, Mail, Heart } from 'lucide-react';
import { HERO_SLIDES, QUICK_ACTIONS } from '@/lib/constants';

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'store': return <Store className="w-6 h-6" />;
      case 'refresh': return <RotateCcw className="w-6 h-6" />;
      case 'mail': return <Mail className="w-6 h-6" />;
      case 'heart': return <Heart className="w-6 h-6" />;
      default: return <Store className="w-6 h-6" />;
    }
  };

  return (
    <section className="container mx-auto max-w-7xl px-4 py-6">
      <div className="relative rounded-xl overflow-hidden shadow-lg">
        <div className="relative h-64 md:h-96" data-testid="hero-carousel">
          {HERO_SLIDES.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 bg-gradient-to-r ${slide.gradient} flex items-center transition-opacity duration-500 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
              data-testid={`slide-${index}`}
            >
              <div className="container mx-auto px-8 md:px-16 flex items-center justify-between">
                <div className="text-white max-w-lg">
                  <h2 className="text-3xl md:text-5xl font-bold mb-4" data-testid={`slide-title-${index}`}>
                    {slide.title}
                  </h2>
                  <p className="text-xl mb-6" data-testid={`slide-subtitle-${index}`}>
                    {slide.subtitle}
                  </p>
                  <Button 
                    className="bg-white text-ayoo-primary hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold text-lg"
                    data-testid={`slide-button-${index}`}
                  >
                    {slide.buttonText}
                  </Button>
                </div>
                {slide.image && (
                  <div className="hidden md:block">
                    <img 
                      src={slide.image} 
                      alt={slide.title}
                      className="rounded-lg shadow-lg w-96 h-72 object-cover"
                      data-testid={`slide-image-${index}`}
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {/* Carousel Controls */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {HERO_SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide 
                  ? 'bg-white' 
                  : 'bg-white bg-opacity-50 hover:bg-opacity-100'
              }`}
              data-testid={`carousel-dot-${index}`}
            />
          ))}
        </div>
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {QUICK_ACTIONS.map((action, index) => (
          <a 
            key={index}
            href="#" 
            className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
            data-testid={`quick-action-${index}`}
          >
            <div className={`w-12 h-12 bg-${action.color} bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-3`}>
              <div className={`text-${action.color}`}>
                {getIcon(action.icon)}
              </div>
            </div>
            <p className="font-medium text-gray-900">{action.title}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
