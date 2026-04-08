import React from 'react';
import { Users, Activity, TrendingUp, Bell } from 'lucide-react';

/**
 * Composant DashboardHeader
 * En-tête du tableau de bord avec statistiques
 * 
 * @param {object} stats - Objet contenant les statistiques
 */
const DashboardHeader = ({ stats}) => {
  const defaultStats = {
    totalPatients: 0,
    activePatients: 0,
    adherenceMoyenne: 0,
    totalAlertes: 0
  };

  const { 
    totalPatients, 
    activePatients, 
    adherenceMoyenne, 
    totalAlertes 
  } = { ...defaultStats, ...stats };

  const statsConfig = [
    {
      label: 'Total patients',
      value: totalPatients,
      icon: Users,
      iconColor: 'text-blue-200'
    },
    {
      label: 'Actifs',
      value: activePatients,
      icon: Activity,
      iconColor: 'text-green-300'
    },
    {
      label: 'Adhérence moyenne',
      value: `${adherenceMoyenne}%`,
      icon: TrendingUp,
      iconColor: 'text-blue-200'
    },
    {
      label: 'Alertes actives',
      value: totalAlertes,
      icon: Bell,
      iconColor: 'text-orange-300'
    }
  ];

  return (
    <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Titre et bouton paramètres */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Tableau de Bord Kinésithérapeute</h1>
            <p className="text-blue-100">
              Gestion complète des patients et analyse des performances
            </p>
          </div>
        </div>
        
        {/* Statistiques */}
        <div className="grid grid-cols-4 gap-4">
          {statsConfig.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index} 
                className="bg-white/10 rounded-lg px-4 py-3 backdrop-blur-sm hover:bg-white/15 transition-colors"
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="text-sm text-blue-100">{stat.label}</div>
                  <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                </div>
                <div className="text-3xl font-bold">{stat.value}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;