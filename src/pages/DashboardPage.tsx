import React, { useState } from 'react';
import Header from '../components/Header';
import ServicesList from '../components/ServicesList';
import ServiceChart from '../components/ServiceChart';
import type { Service, Country, Client } from '../services/hierarchy.mock';

const DashboardPage: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  const handleServiceChange = (service: Service) => {
    setSelectedService(service);
    setSelectedCountry(null);
    setSelectedClient(null);
  };

  const handleCountryChange = (countryId: string) => {
    if (!selectedService) return;
    const country = selectedService.countries.find(c => c.id === countryId) || null;
    setSelectedCountry(country);
    setSelectedClient(null);
  };

  const handleClientChange = (clientId: string) => {
    if (!selectedCountry) return;
    const client = selectedCountry.clients.find(c => c.id === clientId) || null;
    setSelectedClient(client);
  };

  return (
    <div className="min-h-screen bg-ikusi-gray-light">
      <Header />
      <div className="max-w-7xl mx-auto p-4">
        <section className="mb-6">
          <h1 className="text-2xl font-bold">Dashboard de Servicios</h1>
          <p className="text-sm text-gray-600">
            Selecciona un servicio, país y cliente para explorar los datos jerárquicos.
          </p>
        </section>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <aside className="lg:col-span-1 bg-white rounded shadow p-4 space-y-4">
            <ServicesList
              selectedService={selectedService}
              onSelectService={handleServiceChange}
            />

            {selectedService && (
              <div>
                <label className="block mb-1 font-medium">País</label>
                <select
                  value={selectedCountry?.id || ''}
                  onChange={e => handleCountryChange(e.target.value)}
                  className="w-full border rounded px-2 py-1"
                >
                  <option value="">Todos</option>
                  {selectedService.countries.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {selectedCountry && (
              <div>
                <label className="block mb-1 font-medium">Cliente</label>
                <select
                  value={selectedClient?.id || ''}
                  onChange={e => handleClientChange(e.target.value)}
                  className="w-full border rounded px-2 py-1"
                >
                  <option value="">Todos</option>
                  {selectedCountry.clients.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </aside>

          <main className="lg:col-span-2 bg-white rounded shadow p-4">
            <ServiceChart
              selectedService={selectedService}
              selectedCountry={selectedCountry}
              selectedClient={selectedClient}
            />
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
