import React, { useState } from 'react';
import { Plus, Save, X, ChevronDown } from 'lucide-react';

/**
 * Composant ProgrammesTab
 * Interface de création de programme de rééducation
 */
const ProgrammesTab = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    patient: '',
    nomProgramme: '',
    exercices: []
  });

  // Liste des patients disponibles (à remplacer par un appel API)
  const patients = [
    { id: 1, nom: 'Marie Dubois' },
    { id: 2, nom: 'Jean Martin' },
    { id: 3, nom: 'Pierre Lefebvre' },
    { id: 4, nom: 'Sophie Bernard' }
  ];

  // Liste des exercices disponibles
  const exercicesDisponibles = [
    {
      id: 1,
      nom: 'Flexion genou',
      categorie: 'Genou',
      difficulte: 'Moyen'
    },
    {
      id: 2,
      nom: 'Extension quadriceps',
      categorie: 'Genou',
      difficulte: 'Facile'
    },
    {
      id: 3,
      nom: 'Squat assisté',
      categorie: 'Genou',
      difficulte: 'Difficile'
    },
    {
      id: 4,
      nom: 'Renforcement lombaire',
      categorie: 'Dos',
      difficulte: 'Moyen'
    },
    {
      id: 5,
      nom: 'Élévation latérale',
      categorie: 'Épaule',
      difficulte: 'Facile'
    },
    {
      id: 6,
      nom: 'Rotation épaule',
      categorie: 'Épaule',
      difficulte: 'Moyen'
    }
  ];

  const handleAddExercice = (exercice) => {
    const newExercice = {
      ...exercice,
      series: 3,
      repetitions: 10,
      repos: 30,
      commentaire: '', // Commentaire AVANT l'exercice (instructions)
      criteres: {
        amplitude_min: 80,
        vitesse_correcte: true,
        alignement_requis: true
      }
    };
    setFormData({
      ...formData,
      exercices: [...formData.exercices, newExercice]
    });
  };

  const handleRemoveExercice = (index) => {
    const newExercices = formData.exercices.filter((_, i) => i !== index);
    setFormData({ ...formData, exercices: newExercices });
  };

  const handleUpdateExercice = (index, field, value) => {
    const newExercices = [...formData.exercices];
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      newExercices[index][parent][child] = value;
    } else {
      newExercices[index][field] = value;
    }
    setFormData({ ...formData, exercices: newExercices });
  };

  const handleSaveProgram = () => {
    console.log('Enregistrer le programme:', formData);
    alert('Programme créé avec succès !');
    setShowCreateForm(false);
    setFormData({ patient: '', nomProgramme: '', exercices: [] });
  };

  if (!showCreateForm) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Créer un nouveau programme
            </h2>
            <p className="text-gray-600 mb-6">
              Créez un programme de rééducation personnalisé pour vos patients
            </p>
            <button
              onClick={() => setShowCreateForm(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium inline-flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Commencer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Créer un nouveau programme</h2>
        <button
          onClick={() => setShowCreateForm(false)}
          className="text-gray-600 hover:text-gray-900"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Formulaire principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Informations générales */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold mb-4">Informations générales</h3>
            
            <div className="space-y-4">
              {/* Sélection du patient */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Patient *
                </label>
                <select
                  value={formData.patient}
                  onChange={(e) => setFormData({ ...formData, patient: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Sélectionner un patient</option>
                  {patients.map((patient) => (
                    <option key={patient.id} value={patient.id}>
                      {patient.nom}
                    </option>
                  ))}
                </select>
              </div>

              {/* Nom du programme */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom du programme *
                </label>
                <input
                  type="text"
                  value={formData.nomProgramme}
                  onChange={(e) => setFormData({ ...formData, nomProgramme: e.target.value })}
                  placeholder="Ex: Rééducation genou post-opératoire"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Exercices du programme */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold mb-4">
              Exercices du programme ({formData.exercices.length})
            </h3>

            {formData.exercices.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>Aucun exercice ajouté</p>
                <p className="text-sm mt-1">Cliquez sur "+ Ajouter un exercice" pour commencer</p>
              </div>
            ) : (
              <div className="space-y-4">
                {formData.exercices.map((exercice, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="font-semibold text-gray-900">{exercice.nom}</h4>
                        <p className="text-sm text-gray-500">{exercice.categorie}</p>
                      </div>
                      <button
                        onClick={() => handleRemoveExercice(index)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Commentaire AVANT l'exercice (Instructions) */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        💬 Instructions pour le patient (avant l'exercice)
                      </label>
                      <textarea
                        value={exercice.commentaire}
                        onChange={(e) => handleUpdateExercice(index, 'commentaire', e.target.value)}
                        placeholder="Ex: Concentrez-vous sur la stabilité du genou pendant le mouvement. N'hésitez pas à ralentir si vous ressentez une gêne."
                        rows="3"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Ces instructions seront affichées au patient avant qu'il commence l'exercice
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Séries
                        </label>
                        <input
                          type="number"
                          value={exercice.series}
                          onChange={(e) => handleUpdateExercice(index, 'series', parseInt(e.target.value))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Répétitions
                        </label>
                        <input
                          type="number"
                          value={exercice.repetitions}
                          onChange={(e) => handleUpdateExercice(index, 'repetitions', parseInt(e.target.value))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Repos (sec)
                        </label>
                        <input
                          type="number"
                          value={exercice.repos}
                          onChange={(e) => handleUpdateExercice(index, 'repos', parseInt(e.target.value))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                        />
                      </div>
                    </div>

                    {/* Critères d'évaluation IA */}
                    <div className="bg-blue-50 rounded-lg p-3 mb-4">
                      <h5 className="text-sm font-semibold text-gray-900 mb-2">
                        🤖 Critères d'évaluation IA
                      </h5>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="text-sm text-gray-700">Amplitude minimale (%)</label>
                          <input
                            type="number"
                            value={exercice.criteres.amplitude_min}
                            onChange={(e) => handleUpdateExercice(index, 'criteres.amplitude_min', parseInt(e.target.value))}
                            className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                            min="0"
                            max="100"
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <label className="text-sm text-gray-700">Vitesse correcte</label>
                          <input
                            type="checkbox"
                            checked={exercice.criteres.vitesse_correcte}
                            onChange={(e) => handleUpdateExercice(index, 'criteres.vitesse_correcte', e.target.checked)}
                            className="w-5 h-5 text-blue-600 rounded"
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <label className="text-sm text-gray-700">Alignement requis</label>
                          <input
                            type="checkbox"
                            checked={exercice.criteres.alignement_requis}
                            onChange={(e) => handleUpdateExercice(index, 'criteres.alignement_requis', e.target.checked)}
                            className="w-5 h-5 text-blue-600 rounded"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Boutons d'action */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setShowCreateForm(false)}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              onClick={handleSaveProgram}
              disabled={!formData.patient || !formData.nomProgramme || formData.exercices.length === 0}
              className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-5 h-5" />
              Enregistrer le programme
            </button>
          </div>
        </div>

        {/* Bibliothèque d'exercices */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-6">
            <h3 className="text-lg font-semibold mb-4">Bibliothèque d'exercices</h3>
            
            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {exercicesDisponibles.map((exercice) => {
                const isAdded = formData.exercices.some(e => e.id === exercice.id);
                
                return (
                  <div
                    key={exercice.id}
                    className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 text-sm">{exercice.nom}</h4>
                        <p className="text-xs text-gray-500">{exercice.categorie}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        exercice.difficulte === 'Facile' ? 'bg-green-100 text-green-800' :
                        exercice.difficulte === 'Moyen' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {exercice.difficulte}
                      </span>
                    </div>
                    <button
                      onClick={() => handleAddExercice(exercice)}
                      disabled={isAdded}
                      className={`w-full mt-2 px-3 py-1 text-sm rounded-lg transition-colors ${
                        isAdded
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                      }`}
                    >
                      {isAdded ? 'Ajouté' : '+ Ajouter'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgrammesTab;