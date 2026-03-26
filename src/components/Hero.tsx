import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=2069&auto=format&fit=crop")' }}
      />
      {/* Dark Overlay for Premium Feel */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-neutral-950/80 via-neutral-950/60 to-neutral-950" />

      <div className="relative z-20 container mx-auto px-6 text-center mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-sky-500/10 text-sky-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-6 border border-sky-500/20">
            Excelencia Automotriz
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-white leading-tight">
            El próximo nivel en <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-sky-600">
              vehículos premium
            </span>
          </h1>
          <p className="text-lg md:text-xl text-neutral-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Compra, venta y permuta de unidades 0KM y usados seleccionados. Financiación oficial y acompañamiento personalizado en cada etapa.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/5492227513962?text=Hola%20Álvarez%20Automotores,%20estoy%20interesado%20en%20recibir%20asesoramiento."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-sky-600 hover:bg-sky-500 text-white rounded-sm font-medium transition-all flex items-center justify-center gap-2 group shadow-lg shadow-sky-900/20"
            >
              Contactar Asesor
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#stock"
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-neutral-700 hover:border-neutral-500 hover:bg-neutral-800/50 text-white rounded-sm font-medium transition-all flex items-center justify-center"
            >
              Ver Catálogo
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
