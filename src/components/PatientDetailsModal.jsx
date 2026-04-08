import React, { useState, useEffect } from 'react';
import { TrendingUp, FileText, Video } from 'lucide-react';

/**
 * Composant PatientDetailsModal
 * Modal affichant les détails complets d'un patient
 * 
 * @param {object} patient - Objet patient
 * @param {function} onClose - Fonction pour fermer le modal
 * @param {function} fetchDetails - Fonction pour récupérer les détails (optionnel)
 */
const PatientDetailsModal = ({ patient, onClose, fetchDetails }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDetails = async () => {
      setLoading(true);
      
      // Si une fonction fetchDetails est fournie, l'utiliser
      if (fetchDetails) {
        const data = await fetchDetails(patient.id);
        setDetails(data);
      } else {
        // Sinon, utiliser des données mock par défaut
        const mockDetails = {
          id: patient.id,
          rapports_recents: [
            {
              id: 1,
              date: '2024-03-11',
              exercice: 'Flexion genou',
              score_ia: 87,
              duree: '15 min',
              erreurs: [
                'Amplitude insuffisante: 3 répétitions', 
                'Vitesse trop rapide: 2 répétitions'
              ],
              video_url: '#'
            },
            {
              id: 2,
              date: '2024-03-09',
              exercice: 'Extension quadriceps',
              score_ia: 92,
              duree: '12 min',
              erreurs: ['Alignement genou: 1 répétition'],
              video_url: '#'
            }
          ],
          progression: [
            { date: '2024-02-15', score: 65 },
            { date: '2024-02-22', score: 72 },
            { date: '2024-03-01', score: 78 },
            { date: '2024-03-08', score: 85 },
            { date: '2024-03-11', score: 87 }
          ]
        };
        setDetails(mockDetails);
      }
      
      setLoading(false);
    };
    
    loadDetails();
  }, [patient.id, fetchDetails]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header du modal */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Détails - {patient.nom}</h2>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Contenu du modal */}
        {loading ? (
          <div className="p-12 text-center">
            <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600">Chargement des détails...</p>
          </div>
        ) : (
          <div className="p-6 space-y-6">
            {/* Graphique de progression */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                Évolution des performances
              </h3>
              <div className="h-48 flex items-end gap-4">
                {details.progression.map((point, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div 
                      className="w-full bg-blue-500 rounded-t hover:bg-blue-600 transition-colors cursor-pointer" 
                      style={{ height: `${point.score}%` }}
                      title={`Score: ${point.score}%`}
                    >
                    </div>
                    <div className="text-xs text-gray-600 mt-2 font-medium">{point.score}%</div>
                    <div className="text-xs text-gray-500 mt-1">{point.date.slice(5)}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Rapports récents */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-600" />
                Rapports IA récents
              </h3>
              <div className="space-y-3">
                {details.rapports_recents.map((rapport) => (
                  <div 
                    key={rapport.id} 
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="font-semibold text-gray-900">{rapport.exercice}</div>
                        <div className="text-sm text-gray-500">{rapport.date} • {rapport.duree}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className={`text-2xl font-bold ${
                          rapport.score_ia >= 85 ? 'text-green-600' : 
                          rapport.score_ia >= 70 ? 'text-yellow-600' : 
                          'text-red-600'
                        }`}>
                          {rapport.score_ia}%
                        </div>
                        <button 
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Voir la vidéo"
                        >
                          <Video className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                    
                    {rapport.erreurs.length > 0 && (
                      <div className="bg-red-50 rounded p-3 mb-3">
                        <div className="text-sm font-medium text-red-800 mb-1">
                          Erreurs détectées :
                        </div>
                        <ul className="text-sm text-red-700 space-y-1">
                          {rapport.erreurs.map((erreur, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-red-500 mt-0.5">•</span>
                              <span>{erreur}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Remarques du kinésithérapeute */}
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        ✍️ Remarques du kinésithérapeute
                      </label>
                      <textarea
                        defaultValue={rapport.remarques_kine || ''}
                        placeholder="Ajouter des remarques pour ce patient après cet exercice..."
                        rows="3"
                        className="w-full px-3 py-2 border border-green-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none bg-white"
                        onBlur={(e) => {
                          // TODO: Sauvegarder les remarques via API
                          console.log('Remarques sauvegardées:', e.target.value);
                        }}
                      />
                      <p className="text-xs text-green-700 mt-1">
                        Ces remarques seront visibles par le patient
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientDetailsModal;