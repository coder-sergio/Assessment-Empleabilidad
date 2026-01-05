import React from 'react';

interface FiltersPanelProps {
  search: string;
  status: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

/**
 * Panel de filtros para búsqueda y filtrado por estado
 */
export default function FiltersPanel({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: FiltersPanelProps) {
  return (
    <div className="w-full p-6 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl mb-8 border-2 border-gray-200 shadow-md">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Filtros de búsqueda</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col">
          <label htmlFor="search" className="block text-sm font-semibold text-gray-700 mb-2">
            Buscar personaje
          </label>
          <input
            id="search"
            type="text"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            placeholder="Ingresa el nombre del personaje..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="status" className="block text-sm font-semibold text-gray-700 mb-2">
            Filtrar por estado
          </label>
          <select
            id="status"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
          >
            <option value="all">Todos los estados</option>
            <option value="Alive">Vivo</option>
            <option value="Dead">Muerto</option>
            <option value="unknown">Desconocido</option>
          </select>
        </div>
      </div>
    </div>
  );
}

