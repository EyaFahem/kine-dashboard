import React from 'react';

/**
 * Composant FilterDropdown
 * Menu déroulant pour filtrer par statut
 * 
 * @param {string} value - Valeur actuelle du filtre
 * @param {function} onChange - Fonction appelée lors du changement
 * @param {array} options - Options du dropdown (optionnel)
 */
const FilterDropdown = ({ 
  value, 
  onChange, 
  options = [
    { value: 'all', label: 'Tous les statuts' },
    { value: 'actif', label: 'Actif' },
    { value: 'en_attente', label: 'En attente' }
  ]
}) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white cursor-pointer"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default FilterDropdown;