export type Client = { 
  id: string; 
  name: string; 
  revenue: number;
  activeProjects: number;
};

export type Country = { 
  id: string; 
  name: string; 
  clients: Client[]; 
};

export type Service = { 
  id: string; 
  name: string; 
  countries: Country[]; 
};

export const hierarchyMock: Service[] = [
  {
    id: 'net',
    name: 'Redes empresariales',
    countries: [
      {
        id: 'es',
        name: 'España',
        clients: Array.from({ length: 8 }, (_, i) => ({
          id: `es-${i + 1}`,
          name: `Cliente ES ${i + 1}`,
          revenue: Math.floor(Math.random() * 100000) + 5000,
          activeProjects: Math.floor(Math.random() * 10) + 1,
        })),
      },
      {
        id: 'mx',
        name: 'México',
        clients: Array.from({ length: 7 }, (_, i) => ({
          id: `mx-${i + 1}`,
          name: `Cliente MX ${i + 1}`,
          revenue: Math.floor(Math.random() * 120000) + 8000,
          activeProjects: Math.floor(Math.random() * 8) + 1,
        })),
      },
    ],
  },
  {
    id: 'sec',
    name: 'Ciberseguridad',
    countries: [
      {
        id: 'co',
        name: 'Colombia',
        clients: Array.from({ length: 6 }, (_, i) => ({
          id: `co-${i + 1}`,
          name: `Cliente CO ${i + 1}`,
          revenue: Math.floor(Math.random() * 90000) + 5000,
          activeProjects: Math.floor(Math.random() * 5) + 1,
        })),
      },
      {
        id: 'cl',
        name: 'Chile',
        clients: Array.from({ length: 4 }, (_, i) => ({
          id: `cl-${i + 1}`,
          name: `Cliente CL ${i + 1}`,
          revenue: Math.floor(Math.random() * 70000) + 4000,
          activeProjects: Math.floor(Math.random() * 4) + 1,
        })),
      },
    ],
  },
  {
    id: 'cloud',
    name: 'Centro de datos y nube',
    countries: [
      {
        id: 'es',
        name: 'España',
        clients: Array.from({ length: 5 }, (_, i) => ({
          id: `es-c${i + 1}`,
          name: `Cliente Cloud ES ${i + 1}`,
          revenue: Math.floor(Math.random() * 110000) + 7000,
          activeProjects: Math.floor(Math.random() * 6) + 1,
        })),
      },
      {
        id: 'mx',
        name: 'México',
        clients: Array.from({ length: 5 }, (_, i) => ({
          id: `mx-c${i + 1}`,
          name: `Cliente Cloud MX ${i + 1}`,
          revenue: Math.floor(Math.random() * 100000) + 6000,
          activeProjects: Math.floor(Math.random() * 7) + 1,
        })),
      },
    ],
  },
];
