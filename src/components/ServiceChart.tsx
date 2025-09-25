import React from 'react';
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  LabelList,
} from 'recharts';
import type { Service, Country, Client } from '../services/hierarchy.mock';

type ServiceChartProps = {
  selectedService: Service | null;
  selectedCountry: Country | null;
  selectedClient: Client | null;
};

const ServiceChart: React.FC<ServiceChartProps> = ({
  selectedService,
  selectedCountry,
  selectedClient,
}) => {
  if (!selectedService) {
    return <p className="text-ikusi-gray-dark">Selecciona un servicio para ver la gráfica</p>;
  }

  let data = [];
  let title = '';

  if (selectedClient) {
    data = [
      {
        name: selectedClient.name,
        revenue: selectedClient.revenue,
        activeProjects: selectedClient.activeProjects,
      },
    ];
    title = 'Detalle del cliente';
  }
  
  else if (selectedCountry) {
    data = selectedCountry.clients.map((c) => ({
      name: c.name,
      revenue: c.revenue,
      activeProjects: c.activeProjects,
    }));
    title = `Clientes en ${selectedCountry.name}`;
  }
  
  else {
    data = selectedService.countries.map((c) => ({
      name: c.name,
      revenue: c.clients.reduce((sum, cl) => sum + cl.revenue, 0),
      activeProjects: c.clients.reduce((sum, cl) => sum + cl.activeProjects, 0),
    }));
    title = `Resumen por país del servicio ${selectedService.name}`;
  }

  return (
    <div>
      <h3 className="font-semibold mb-2 text-ikusi-text">{title}</h3>
      <ResponsiveContainer width="100%" height={350}>
        <ComposedChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f5" />
          <XAxis dataKey="name" stroke="#001c33" />
          <YAxis yAxisId="left" orientation="left" stroke="#001c33" />
          <YAxis yAxisId="right" orientation="right" stroke="#001c33" />
          <Tooltip
            formatter={(value: number, name: string) =>
              name === 'revenue' ? `$${value.toLocaleString()}` : value
            }
            contentStyle={{
              backgroundColor: '#f5f5f5',
              border: '1px solid #949494',
              color: '#001c33',
            }}
          />
          <Legend />
          <Bar yAxisId="left" dataKey="revenue" fill="#00bc70" name="Ganancias">
            <LabelList
              dataKey="revenue"
              position="top"
              formatter={(v) =>
                typeof v === 'number' ? `$${v.toLocaleString()}` : v ?? ''
              }
              fill="#001c33"
            />
          </Bar>
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="activeProjects"
            stroke="#001c33"
            name="Proyectos activos"
            strokeWidth={2}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ServiceChart;