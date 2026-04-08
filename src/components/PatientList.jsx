import React from 'react';
import { Users } from 'lucide-react';
import PatientCard from './PatientCard';

/**
 * Composant PatientList
 * Liste de patients avec gestion du loading et état vide
 * 
 * @param {array} patients - Tableau des patients à afficher
 * @param {boolean} loading - État de chargement
 * @param {function} onViewDetails - Callback pour voir les détails
 * @param {function} onCreateProgram - Callback pour créer un programme
 * @param {function} onAcceptPatient - Callback pour accepter un patient
 * @param {function} onRejectPatient - Callback pour refuser un patient
 */
const PatientList = ({ 
  patients, 
  loading, 
  onViewDetails, 
  onCreateProgram, 
  onAcceptPatient,
  onRejectPatient
}) => {
  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-600">Chargement des patients...</p>
      </div>
    );
  }

  if (patients.length === 0) {
    return (
      <div className="text-center py-12">
        <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-600 text-lg font-medium">Aucun patient trouvé</p>
        <p className="text-gray-500 text-sm mt-2">
          Ajustez vos filtres ou ajoutez un nouveau patient
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {patients.map((patient) => (
        <PatientCard 
          key={patient.id} 
          patient={patient}
          onViewDetails={onViewDetails}
          onCreateProgram={onCreateProgram}
          onAcceptPatient={onAcceptPatient}
          onRejectPatient={onRejectPatient}
        />
      ))}
    </div>
  );
};

export default PatientList;