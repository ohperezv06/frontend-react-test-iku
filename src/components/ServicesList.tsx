import React from 'react';
import { hierarchyMock } from '../services/hierarchy.mock';
import type { Service } from '../services/hierarchy.mock';

type ServicesListProps = {
  selectedService: Service | null;
  onSelectService: (s: Service) => void;
};

const ServicesList: React.FC<ServicesListProps> = ({ selectedService, onSelectService }) => {
  return (
    <div className="space-y-3">
      <h2 className="font-semibold text-lg">Servicios de Ikusi</h2>
      <ul className="space-y-2">
        {hierarchyMock.map(service => (
          <li key={service.id}>
            <button
              onClick={() => onSelectService(service)}
              className={`block w-full text-left px-3 py-2 rounded 
                ${selectedService?.id === service.id ? 'bg-blue-100 font-semibold' : 'hover:bg-gray-100'}`}
            >
              {service.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ServicesList;