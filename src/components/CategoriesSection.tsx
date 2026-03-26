import { motion } from 'motion/react';
import { ArrowUpRight, Handshake, Percent, Car } from 'lucide-react';

export default function CategoriesSection() {
  return (
    <section id="financiacion" className="py-24 bg-neutral-900 border-y border-neutral-800">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Oportunidades y Servicios</h2>
          <p className="text-neutral-400 font-light">
            Soluciones integrales diseñadas para facilitar el acceso a tu próximo vehículo con el respaldo que merecés.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Financiación Block */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group relative overflow-hidden rounded-sm bg-neutral-950 border border-neutral-800 p-8 md:p-12 flex flex-col justify-between min-h-[320px]"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
              <Percent className="w-48 h-48 text-sky-500" />
            </div>
            <div className="relative z-10">
              <span className="inline-block py-1 px-3 rounded-sm bg-sky-500/10 text-sky-400 text-xs font-semibold tracking-widest uppercase mb-4">
                Créditos Prendarios
              </span>
              <h3 className="text-3xl font-bold text-white mb-4">Financiación Oficial</h3>
              <p className="text-neutral-400 font-light max-w-sm mb-8">
                Trabajamos con las principales entidades bancarias para ofrecerte tasas preferenciales y cuotas fijas en pesos.
              </p>
            </div>
            <a
              href="https://wa.me/5492227513962?text=Hola,%20quiero%20consultar%20por%20opciones%20de%20financiación."
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-2 text-sky-400 font-medium hover:text-sky-300 transition-colors w-fit"
            >
              Consultar planes <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </motion.div>

          {/* Permutas Block */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group relative overflow-hidden rounded-sm bg-neutral-950 border border-neutral-800 p-8 md:p-12 flex flex-col justify-between min-h-[320px]"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
              <Handshake className="w-48 h-48 text-sky-500" />
            </div>
            <div className="relative z-10">
              <span className="inline-block py-1 px-3 rounded-sm bg-neutral-800 text-neutral-300 text-xs font-semibold tracking-widest uppercase mb-4">
                Tomamos tu usado
              </span>
              <h3 className="text-3xl font-bold text-white mb-4">Permutas al mejor valor</h3>
              <p className="text-neutral-400 font-light max-w-sm mb-8">
                Cotizamos tu vehículo en el acto. Aseguramos una tasación justa y transparente para que des el salto a tu próximo auto.
              </p>
            </div>
            <a
              href="https://wa.me/5492227513962?text=Hola,%20quiero%20cotizar%20mi%20vehículo%20para%20una%20permuta."
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-2 text-white font-medium hover:text-neutral-300 transition-colors w-fit"
            >
              Cotizar mi vehículo <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
