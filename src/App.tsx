import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustSection from './components/TrustSection';
import VehicleGrid from './components/VehicleGrid';
import CategoriesSection from './components/CategoriesSection';
import AboutContactSection from './components/AboutContactSection';
import VehicleDetail from './components/VehicleDetail';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';
import { Vehicle } from './data/mockData';

export default function App() {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 font-sans selection:bg-sky-500/30">
      <Navbar />
      
      {selectedVehicle ? (
        <VehicleDetail vehicle={selectedVehicle} onBack={() => setSelectedVehicle(null)} />
      ) : (
        <main>
          <Hero />
          <TrustSection />
          <VehicleGrid onSelectVehicle={setSelectedVehicle} />
          <CategoriesSection />
          <AboutContactSection />
        </main>
      )}

      <WhatsAppFloatingButton />
    </div>
  );
}
