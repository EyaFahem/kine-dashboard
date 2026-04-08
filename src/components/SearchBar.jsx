import React from 'react';
import { Search } from 'lucide-react';

/**
 * Composant SearchBar
 * Barre de recherche réutilisable avec icône
 * 
 * @param {string} value - Valeur actuelle de la recherche
 * @param {function} onChange - Fonction appelée lors de la modification
 * @param {string} placeholder - Texte du placeholder (optionnel)
 */
const SearchBar = ({ value, onChange, placeholder = "Rechercher un patient..." }) => {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
};

export default SearchBar;