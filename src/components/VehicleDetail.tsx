import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, Calendar, Gauge, Fuel, Settings2, MessageCircle } from 'lucide-react';
import { Vehicle } from '../data/mockData';

interface Props {
  vehicle: Vehicle;
  onBack: () => void;
}

export default function VehicleDetail({ vehicle, onBack }: Props) {
  // Scroll to top when opening detail
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whatsappMessage = `Hola Álvarez Automotores, estoy interesado en el ${vehicle.make} ${vehicle.model} (${vehicle.year}). ¿Podrían brindarme más información?`;
  const whatsappUrl = `https://wa.me/5492227513962?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-neutral-950 pt-24 pb-12"
    >
      <div className="container mx-auto px-6">
        {/* Top Bar */}
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-neutral-400 hover:text-white mb-8 transition-colors font-medium text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Volver al catálogo
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Gallery */}
          <div className="space-y-4">
            <div className="aspect-[4/3] rounded-sm overflow-hidden bg-neutral-900 border border-neutral-800">
              <img 
                src={vehicle.gallery[0] || vehicle.image} 
                alt={`${vehicle.make} ${vehicle.model}`} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {vehicle.gallery.length > 1 && (
              <div className="grid grid-cols-3 gap-4">
                {vehicle.gallery.slice(1).map((img, idx) => (
                  <div key={idx} className="aspect-[4/3] rounded-sm overflow-hidden bg-neutral-900 border border-neutral-800">
                    <img 
                      src={img} 
                      alt={`${vehicle.make} ${vehicle.model} detail ${idx + 1}`} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <span className="inline-block py-1 px-3 rounded-sm bg-neutral-900 text-neutral-300 text-xs font-semibold tracking-widest uppercase mb-4 border border-neutral-800">
                {vehicle.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
                {vehicle.make} {vehicle.model}
              </h1>
              <p className="text-3xl font-light text-sky-400 mt-6">
                {vehicle.currency} {vehicle.price.toLocaleString()}
              </p>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-neutral-900/50 border border-neutral-800 p-4 rounded-sm flex items-center gap-4">
                <Calendar className="w-6 h-6 text-neutral-500" />
                <div>
                  <p className="text-xs text-neutral-500 uppercase font-semibold">Año</p>
                  <p className="text-white font-medium">{vehicle.year}</p>
                </div>
              </div>
              <div className="bg-neutral-900/50 border border-neutral-800 p-4 rounded-sm flex items-center gap-4">
                <Gauge className="w-6 h-6 text-neutral-500" />
                <div>
                  <p className="text-xs text-neutral-500 uppercase font-semibold">Kilometraje</p>
                  <p className="text-white font-medium">{vehicle.km.toLocaleString()} km</p>
                </div>
              </div>
              <div className="bg-neutral-900/50 border border-neutral-800 p-4 rounded-sm flex items-center gap-4">
                <Settings2 className="w-6 h-6 text-neutral-500" />
                <div>
                  <p className="text-xs text-neutral-500 uppercase font-semibold">Transmisión</p>
                  <p className="text-white font-medium">{vehicle.transmission}</p>
                </div>
              </div>
              <div className="bg-neutral-900/50 border border-neutral-800 p-4 rounded-sm flex items-center gap-4">
                <Fuel className="w-6 h-6 text-neutral-500" />
                <div>
                  <p className="text-xs text-neutral-500 uppercase font-semibold">Motor / Comb.</p>
                  <p className="text-white font-medium">{vehicle.engine} • {vehicle.fuel}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-10">
              <h3 className="text-lg font-semibold text-white mb-4">Descripción de la unidad</h3>
              <p className="text-neutral-400 font-light leading-relaxed">
                {vehicle.description}
              </p>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <div className="flex items-center gap-2 text-sm text-neutral-300">
                <CheckCircle2 className="w-4 h-4 text-sky-500" /> Unidad peritada
              </div>
              <div className="flex items-center gap-2 text-sm text-neutral-300">
                <CheckCircle2 className="w-4 h-4 text-sky-500" /> Documentación al día
              </div>
              <div className="flex items-center gap-2 text-sm text-neutral-300">
                <CheckCircle2 className="w-4 h-4 text-sky-500" /> Lista para transferir
              </div>
            </div>

            {/* CTA */}
            <div className="mt-auto pt-8 border-t border-neutral-800">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-sky-600 hover:bg-sky-500 text-white rounded-sm font-medium transition-all flex items-center justify-center gap-2 shadow-lg shadow-sky-900/20"
              >
                <MessageCircle className="w-5 h-5" /> Consultar por este vehículo
              </a>
              <p className="text-center text-xs text-neutral-500 mt-4">
                Respondemos a la brevedad. Podés consultar por opciones de permuta o financiación.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
