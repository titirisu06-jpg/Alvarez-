import { motion } from 'motion/react';
import { ShieldCheck, CarFront, BadgeDollarSign, Headphones } from 'lucide-react';

const features = [
  {
    icon: CarFront,
    title: "0KM y Usados Premium",
    description: "Unidades rigurosamente seleccionadas, peritadas y garantizadas para tu tranquilidad."
  },
  {
    icon: BadgeDollarSign,
    title: "Financiación Oficial",
    description: "Accedé a las mejores tasas del mercado con planes a tu medida para tu próximo vehículo."
  },
  {
    icon: ShieldCheck,
    title: "Operación Segura",
    description: "Transparencia total y respaldo institucional en cada compra, venta o permuta."
  },
  {
    icon: Headphones,
    title: "Atención Personalizada",
    description: "Te acompañamos y asesoramos desde la primera consulta hasta la entrega de la llave."
  }
];

export default function TrustSection() {
  return (
    <section className="py-24 bg-neutral-950 relative z-10 border-b border-neutral-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-sm bg-neutral-900/40 border border-neutral-800/60 hover:border-sky-500/30 hover:bg-neutral-900/80 transition-all group"
            >
              <div className="w-12 h-12 rounded-sm bg-sky-500/10 flex items-center justify-center mb-6 text-sky-400 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">{feature.title}</h3>
              <p className="text-neutral-400 font-light leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
