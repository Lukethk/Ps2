import React, { useState, useEffect } from 'react';
import { 
  MagnifyingGlassIcon, 
  FunnelIcon,
  DocumentTextIcon,
  CalendarIcon,
  UserIcon,
  EyeIcon,
  ArrowUpTrayIcon
} from '@heroicons/react/24/outline';

const HistorialFormularios = () => {
  const [formularios, setFormularios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('todos');


  const mockData = [
    {
      id: 1,
      fecha: '2025-01-15',
      departamento: 'Bomberos Central',
      solicitante: 'Juan Pérez',
      tipo: 'Equipamiento',
      estado: 'Aprobado',
      descripcion: 'Solicitud de nuevos cascos de seguridad'
    },
    {
      id: 2,
      fecha: '2025-01-14',
      departamento: 'Bomberos Norte',
      solicitante: 'María González',
      tipo: 'Infraestructura',
      estado: 'En Revisión',
      descripcion: 'Reparación de sistema de alarmas'
    },
    {
      id: 3,
      fecha: '2025-01-13',
      departamento: 'Bomberos Sur',
      solicitante: 'Carlos Rodríguez',
      tipo: 'Vehículos',
      estado: 'Pendiente',
      descripcion: 'Mantenimiento preventivo de camiones'
    },
    {
      id: 4,
      fecha: '2025-01-12',
      departamento: 'Bomberos Este',
      solicitante: 'Ana López',
      tipo: 'Capacitación',
      estado: 'Aprobado',
      descripcion: 'Curso de rescate en altura'
    },
    {
      id: 5,
      fecha: '2025-01-11',
      departamento: 'Bomberos Oeste',
      solicitante: 'Roberto Silva',
      tipo: 'Equipamiento',
      estado: 'Rechazado',
      descripcion: 'Compra de extintores adicionales'
    }
  ];

  useEffect(() => {
    setTimeout(() => {
      setFormularios(mockData);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (estado) => {
    switch (estado) {
      case 'Aprobado':
        return 'bg-green-100 text-green-800';
      case 'En Revisión':
        return 'bg-yellow-100 text-yellow-800';
      case 'Pendiente':
        return 'bg-blue-100 text-blue-800';
      case 'Rechazado':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredFormularios = formularios.filter(formulario => {
    const matchesSearch = formulario.departamento.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         formulario.solicitante.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         formulario.descripcion.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'todos' || formulario.estado === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Historial de Formularios</h1>
          <p className="text-gray-600 mt-2">
            Visualice y gestione todos los formularios enviados
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <button className="btn-primary flex items-center">
            <ArrowUpTrayIcon className="w-5 h-5 mr-2" />
            Exportar
          </button>
        </div>
      </div>

      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar por departamento, solicitante o descripción..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <FunnelIcon className="w-5 h-5 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input-field"
            >
              <option value="todos">Todos los estados</option>
              <option value="Aprobado">Aprobado</option>
              <option value="En Revisión">En Revisión</option>
              <option value="Pendiente">Pendiente</option>
              <option value="Rechazado">Rechazado</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fecha
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Departamento
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Solicitante
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tipo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Descripción
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredFormularios.map((formulario) => (
                <tr key={formulario.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    #{formulario.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center">
                      <CalendarIcon className="w-4 h-4 mr-1" />
                      {new Date(formulario.fecha).toLocaleDateString('es-ES')}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formulario.departamento}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex items-center">
                      <UserIcon className="w-4 h-4 mr-1" />
                      {formulario.solicitante}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex items-center">
                      <DocumentTextIcon className="w-4 h-4 mr-1" />
                      {formulario.tipo}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(formulario.estado)}`}>
                      {formulario.estado}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">
                    {formulario.descripcion}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-primary-600 hover:text-primary-900 flex items-center">
                      <EyeIcon className="w-4 h-4 mr-1" />
                      Ver
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredFormularios.length === 0 && (
          <div className="text-center py-12">
            <DocumentTextIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No se encontraron formularios
            </h3>
            <p className="text-gray-500">
              No hay formularios que coincidan con los criterios de búsqueda.
            </p>
          </div>
        )}
      </div>

      {filteredFormularios.length > 0 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Mostrando <span className="font-medium">{filteredFormularios.length}</span> de{' '}
            <span className="font-medium">{formularios.length}</span> formularios
          </div>
          <div className="flex space-x-2">
            <button className="btn-secondary px-3 py-2 text-sm">Anterior</button>
            <button className="btn-primary px-3 py-2 text-sm">Siguiente</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistorialFormularios; 