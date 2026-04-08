/**
 * Service API Mock
 * Simule les appels API pour le développement
 * Remplacer ces fonctions par de vrais appels API en production
 */

const mockAPI = {
  /**
   * Récupère la liste des patients
   * @returns {Promise<Array>} Liste des patients
   */
  fetchPatients: async () => {
    // Simuler un délai réseau
    await new Promise(resolve => setTimeout(resolve, 800));
    
    return [
      {
        id: 1,
        nom: 'Marie Dubois',
        email: 'marie.dubois@email.com',
        telephone: '+33 6 12 34 56 78',
        statut: 'actif',
        avatar: 'https://i.pravatar.cc/150?img=1',
        seances: 24,
        seances_prescrites: 26,
        adherence: 92,
        derniere_seance: '2024-03-10',
        programme_actuel: 'Rééducation genou post-opératoire',
        alertes: 0,
        evolution: '+15%'
      },
      {
        id: 2,
        nom: 'Jean Martin',
        email: 'jean.martin@email.com',
        telephone: '+33 6 23 45 67 89',
        statut: 'actif',
        avatar: 'https://i.pravatar.cc/150?img=12',
        seances: 18,
        seances_prescrites: 20,
        adherence: 90,
        derniere_seance: '2024-03-11',
        programme_actuel: 'Renforcement lombaire',
        alertes: 1,
        evolution: '+8%'
      },
      {
        id: 3,
        nom: 'Sophie Bernard',
        email: 'sophie.bernard@email.com',
        telephone: '+33 6 34 56 78 90',
        statut: 'en_attente',
        avatar: 'https://i.pravatar.cc/150?img=5',
        seances: 0,
        seances_prescrites: 0,
        adherence: 0,
        derniere_seance: '—',
        programme_actuel: '—',
        alertes: 0,
        evolution: '—'
      },
      {
        id: 4,
        nom: 'Pierre Lefebvre',
        email: 'pierre.lefebvre@email.com',
        telephone: '+33 6 45 67 89 01',
        statut: 'actif',
        avatar: 'https://i.pravatar.cc/150?img=13',
        seances: 32,
        seances_prescrites: 30,
        adherence: 107,
        derniere_seance: '2024-03-09',
        programme_actuel: 'Rééducation épaule',
        alertes: 2,
        evolution: '+22%'
      },
      {
        id: 5,
        nom: 'Claire Rousseau',
        email: 'claire.rousseau@email.com',
        telephone: '+33 6 56 78 90 12',
        statut: 'actif',
        avatar: 'https://i.pravatar.cc/150?img=9',
        seances: 15,
        seances_prescrites: 20,
        adherence: 75,
        derniere_seance: '2024-03-08',
        programme_actuel: 'Rééducation cheville',
        alertes: 0,
        evolution: '+5%'
      }
    ];
  },

  /**
   * Récupère les détails d'un patient spécifique
   * @param {number} patientId - ID du patient
   * @returns {Promise<Object>} Détails du patient
   */
  fetchPatientDetails: async (patientId) => {
    // Simuler un délai réseau
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      id: patientId,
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
          video_url: '#',
          remarques_kine: 'Bon effort général. Concentrez-vous davantage sur l\'amplitude complète du mouvement.'
        },
        {
          id: 2,
          date: '2024-03-09',
          exercice: 'Extension quadriceps',
          score_ia: 92,
          duree: '12 min',
          erreurs: ['Alignement genou: 1 répétition'],
          video_url: '#',
          remarques_kine: 'Excellent travail ! Continuez ainsi, votre technique s\'améliore.'
        },
        {
          id: 3,
          date: '2024-03-07',
          exercice: 'Squat assisté',
          score_ia: 78,
          duree: '18 min',
          erreurs: [
            'Alignement genou: 5 répétitions',
            'Amplitude insuffisante: 2 répétitions'
          ],
          video_url: '#',
          remarques_kine: '' // Pas encore de remarques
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
  },

  /**
   * Ajoute un nouveau patient
   * @param {Object} patientData - Données du nouveau patient
   * @returns {Promise<Object>} Patient créé
   */
  addPatient: async (patientData) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      id: Date.now(),
      ...patientData,
      statut: 'en_attente',
      seances: 0,
      seances_prescrites: 0,
      adherence: 0,
      derniere_seance: '—',
      programme_actuel: '—',
      alertes: 0,
      evolution: '—'
    };
  },

  /**
   * Met à jour un patient
   * @param {number} patientId - ID du patient
   * @param {Object} updates - Données à mettre à jour
   * @returns {Promise<Object>} Patient mis à jour
   */
  updatePatient: async (patientId, updates) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      id: patientId,
      ...updates
    };
  },

  /**
   * Supprime un patient
   * @param {number} patientId - ID du patient
   * @returns {Promise<boolean>} Succès de la suppression
   */
  deletePatient: async (patientId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return true;
  },

  /**
   * Exporte les données d'un patient
   * @param {number} patientId - ID du patient
   * @param {string} format - Format d'export ('pdf', 'csv')
   * @returns {Promise<Blob>} Données exportées
   */
  exportPatientData: async (patientId, format = 'pdf') => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Simuler un fichier
    return new Blob(['Données du patient exportées'], { type: 'application/pdf' });
  }
};

export default mockAPI;