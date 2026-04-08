import React from 'react';
import { 
  Eye, 
  Target, 
  BarChart3, 
  Download, 
  Check, 
  Phone, 
  X,
  Mail, 
  ClipboardList, 
  AlertTriangle 
} from 'lucide-react';

/**
 * Composant PatientCard
 * Carte affichant les informations d'un patient avec actions
 * 
 * @param {object} patient - Objet contenant les données du patient
 * @param {function} onViewDetails - Callback pour voir les détails
 * @param {function} onCreateProgram - Callback pour créer un programme
 * @param {function} onAcceptPatient - Callback pour accepter un patient
 * @param {function} onRejectPatient - Callback pour refuser un patient
 */
const PatientCard = ({ 
  patient, 
  onViewDetails, 
  onCreateProgram, 
  onAcceptPatient,
  onRejectPatient
}) => {
  const statusColors = {
    actif: 'bg-green-100 text-green-800',
    en_attente: 'bg-yellow-100 text-yellow-800',
    refuse: 'bg-red-100 text-red-800'
  };

  const statusLabels = {
    actif: 'Actif',
    en_attente: 'En attente',
    refuse: 'Refusé'
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        {/* Section gauche - Info patient */}
        <div className="flex items-start gap-4 flex-1">
          <div className="relative">
            <img
              src={patient.avatar}
              alt={patient.nom}
              className="w-16 h-16 rounded-full object-cover"
            />
            {patient.alertes > 0 && (
              <div className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                {patient.alertes}
              </div>
            )}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-lg font-semibold text-gray-900">{patient.nom}</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[patient.statut]}`}>
                {statusLabels[patient.statut]}
              </span>
            </div>
            <div className="flex flex-col gap-1 text-sm text-gray-600 mb-2">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>{patient.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>{patient.telephone}</span>
              </div>
            </div>
            {patient.programme_actuel !== '—' && (
              <div className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 px-2 py-1 rounded inline-block">
                <ClipboardList className="w-4 h-4" />
                <span className="font-medium">{patient.programme_actuel}</span>
              </div>
            )}
          </div>
        </div>

        {/* Section centre - Métriques */}
        <div className="flex items-center gap-6 px-6 border-l border-r border-gray-200">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">
              {patient.seances}/{patient.seances_prescrites}
            </div>
            <div className="text-xs text-gray-500">Séances</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold ${
              patient.adherence >= 90 ? 'text-green-600' : 
              patient.adherence >= 70 ? 'text-yellow-600' : 
              'text-red-600'
            }`}>
              {patient.adherence}%
            </div>
            <div className="text-xs text-gray-500">Adhérence</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-medium text-gray-900">{patient.derniere_seance}</div>
            <div className="text-xs text-gray-500">Dernière séance</div>
          </div>
        </div>

        {/* Section droite - Actions */}
        <div className="flex flex-col gap-2">
          {/* Boutons pour patients actifs */}
          {patient.statut === 'actif' && (
            <>
              <div className="flex gap-2">
                <button 
                  onClick={() => onViewDetails(patient)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Voir détails"
                >
                  <Eye className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => onCreateProgram(patient)}
                  className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                  title="Créer/Modifier programme"
                >
                  <Target className="w-5 h-5" />
                </button>
              </div>
            </>
          )}

          {/* Boutons pour patients en attente */}
          {patient.statut === 'en_attente' && (
            <div className="flex flex-col gap-2">
              <button 
                onClick={() => onAcceptPatient(patient)}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                title="Accepter le patient"
              >
                <Check className="w-5 h-5" />
                Accepter
              </button>
              <button 
                onClick={() => onRejectPatient(patient)}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                title="Refuser le patient"
              >
                <X className="w-5 h-5" />
                Refuser
              </button>
            </div>
          )}

          {/* Affichage pour patients refusés */}
          {patient.statut === 'refuse' && (
            <div className="text-center">
              <span className="text-sm text-red-600 font-medium">Patient refusé</span>
            </div>
          )}
        </div>
      </div>
      
      {/* Alertes */}
      {patient.alertes > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-2 text-sm text-red-600">
            <AlertTriangle className="w-4 h-4" />
            <span className="font-medium">
              {patient.alertes} alerte{patient.alertes > 1 ? 's' : ''} détectée{patient.alertes > 1 ? 's' : ''}
            </span>
            <button className="ml-2 text-xs underline hover:text-red-700">
              Voir détails
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientCard;