import React from 'react';
import { Users, ClipboardList, BarChart3, FileText, MessageSquare } from 'lucide-react';

/**
 * Composant NavigationTabs
 * Navigation par onglets pour le tableau de bord
 * 
 * @param {string} activeTab - ID de l'onglet actif
 * @param {function} onTabChange - Callback lors du changement d'onglet
 * @param {array} customTabs - Onglets personnalisés (optionnel)
 */
const NavigationTabs = ({ activeTab, onTabChange, customTabs }) => {
  const defaultTabs = [
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'programmes', label: 'Programmes', icon: ClipboardList },
  ];

  const tabs = customTabs || defaultTabs;

  return (
    <div className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors border-b-2 ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-blue-600'
                    : 'text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-300'
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default NavigationTabs;