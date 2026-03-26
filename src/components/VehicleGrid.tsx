import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { vehicles, Vehicle } from '../data/mockData';
import { ArrowRight } from 'lucide-react';

const categories = ["Todos", "Autos", "SUV", "Pick-ups", "Premium"];

export default function VehicleGrid({ onSelectVehicle }: { onSelectVehicle: (v: Vehicle) => void }) {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filteredVehicles = activeCategory === "Todos"
    ? vehicles
    : vehicles.filter(v => v.category === activeCategory);

  return (
    <section id="stock" className="py-24 bg-neutral-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Stock Destacado</h2>
            <p className="text-neutral-400 max-w-xl font-light">
              Descubrí nuestra selección de vehículos revisados y garantizados, listos para ser tuyos.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-sm text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-900/20'
                    : 'bg-neutral-900 text-neutral-400 hover:bg-neutral-800 hover:text-white border border-neutral-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {filteredVehicles.map((vehicle, idx) => (
              <motion.div
                layout
                key={vehicle.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group bg-neutral-900/50 border border-neutral-800 rounded-sm overflow-hidden hover:border-sky-500/50 transition-all flex flex-col cursor-pointer"
                onClick={() => onSelectVehicle(vehicle)}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-800">
                  <img
                    src={vehicle.image}
                    alt={`${vehicle.make} ${vehicle.model}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-neutral-950/80 backdrop-blur-md px-3 py-1 rounded-sm text-xs font-semibold tracking-wider text-white border border-neutral-700/50">
                    {vehicle.year}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="mb-4">
                    <p className="text-sky-400 text-sm font-semibold tracking-wide mb-1 uppercase">{vehicle.make}</p>
                    <h3 className="text-xl font-bold text-white line-clamp-1">{vehicle.model}</h3>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-neutral-400 mb-6 font-light">
                    <span>{vehicle.km.toLocaleString()} km</span>
                    <span className="w-1 h-1 rounded-full bg-neutral-700"></span>
                    <span>{vehicle.transmission}</span>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-5 border-t border-neutral-800/60">
                    <div className="text-lg font-bold text-white">
                      {vehicle.currency} {vehicle.price.toLocaleString()}
                    </div>
                    <span className="text-sky-400 group-hover:text-sky-300 font-medium text-sm flex items-center gap-1 transition-colors">
                      Ver detalle <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
