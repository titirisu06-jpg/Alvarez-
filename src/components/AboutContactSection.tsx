import { motion } from 'motion/react';
import { MapPin, Phone, Instagram, Clock, ChevronRight } from 'lucide-react';

export default function AboutContactSection() {
  return (
    <section id="nosotros" className="py-24 bg-neutral-950 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-sky-900/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: About Text & Image */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">
                Tradición y excelencia en cada entrega
              </h2>
              <div className="space-y-4 text-neutral-400 font-light leading-relaxed">
                <p>
                  En <strong className="text-white font-medium">Álvarez Automotores</strong> entendemos que comprar un vehículo es más que una transacción comercial; es alcanzar una meta, cumplir un sueño o dar un paso adelante.
                </p>
                <p>
                  Nacimos con la convicción de elevar el estándar del mercado automotor en Navarro y la región. Nos especializamos en unidades 0KM y usados premium, garantizando el estado impecable de cada vehículo que ingresa a nuestro salón.
                </p>
                <p>
                  Nuestro compromiso es brindarte seguridad, transparencia y un asesoramiento genuino para que tomes la mejor decisión.
                </p>
              </div>
            </div>

            <div className="relative aspect-video rounded-sm overflow-hidden border border-neutral-800">
              <img 
                src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=1200" 
                alt="Showroom Álvarez Automotores" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white font-semibold tracking-wider uppercase text-sm">Nuestro Showroom</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Info & Map */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-neutral-900/50 border border-neutral-800 p-8 md:p-12 rounded-sm"
          >
            <h3 className="text-2xl font-bold text-white mb-8">Visitanos</h3>
            
            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-neutral-800 flex items-center justify-center text-sky-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-white font-medium mb-1">Dirección</p>
                  <p className="text-neutral-400 text-sm">Av. 16 entre 127 y 129<br/>Navarro, Buenos Aires</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-neutral-800 flex items-center justify-center text-sky-400 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-white font-medium mb-1">Horarios</p>
                  <p className="text-neutral-400 text-sm">Lunes a Viernes: 08:30 a 12:30 y 16:00 a 20:00<br/>Sábados: 09:00 a 13:00</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-neutral-800 flex items-center justify-center text-sky-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-white font-medium mb-1">WhatsApp Comercial</p>
                  <a href="https://wa.me/5492227513962" target="_blank" rel="noopener noreferrer" className="text-neutral-400 text-sm hover:text-sky-400 transition-colors">
                    +54 9 2227 513962
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-neutral-800 flex items-center justify-center text-sky-400 shrink-0">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-white font-medium mb-1">Instagram</p>
                  <a href="https://instagram.com/automotores.ealvarez" target="_blank" rel="noopener noreferrer" className="text-neutral-400 text-sm hover:text-sky-400 transition-colors">
                    @automotores.ealvarez
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://maps.google.com/?q=Av.+16+entre+127+y+129,+Navarro,+Buenos+Aires" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1 px-6 py-3 bg-neutral-800 hover:bg-neutral-700 text-white text-center rounded-sm font-medium transition-colors text-sm flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4" /> Cómo llegar
              </a>
              <a 
                href="https://wa.me/5492227513962?text=Hola%20Álvarez%20Automotores,%20quisiera%20coordinar%20una%20visita." 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1 px-6 py-3 bg-sky-600 hover:bg-sky-500 text-white text-center rounded-sm font-medium transition-colors text-sm flex items-center justify-center gap-2 group"
              >
                Agendar visita <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
