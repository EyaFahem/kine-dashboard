import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';

// Importer les composants communs
import SearchBar from './components/SearchBar';
import FilterDropdown from './components/FilterDropdown';
import PatientList from './components/PatientList';
import PatientDetailsModal from './components/PatientDetailsModal';
import DashboardHeader from './components/DashboardHeader';
import NavigationTabs from './components/NavigationTabs';
import AddPatientModal from './components/AddPatientModal';

// Importer les composants des pages/onglets
import ProgrammesTab from './components/ProgrammesTab';

// Importer le service API
import mockAPI from './services/mockAPI';

/**
 * Composant principal App
 * Gère la navigation et l'affichage conditionnel des onglets
 */
export default function App() {
  // États globaux
  const [activeTab, setActiveTab] = useState('patients');
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showModal, setShowModal] = useState(false);
   const [showAddPatientModal, setShowAddPatientModal] = useState(false);

  // Chargement initial des patients
  useEffect(() => {
    const loadPatients = async () => {
      setLoading(true);
      try {
        const data = await mockAPI.fetchPatients();
        setPatients(data);
        setFilteredPatients(data);
      } catch (error) {
        console.error('Erreur lors du chargement des patients:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadPatients();
  }, []);

  // Filtrage des patients (recherche + statut)
  useEffect(() => {
    let result = patients;

    if (searchTerm) {
      result = result.filter(patient =>
        patient.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      result = result.filter(patient => patient.statut === statusFilter);
    }

    setFilteredPatients(result);
  }, [searchTerm, statusFilter, patients]);

  // Calcul des statistiques pour le header
  const stats = {
    totalPatients: patients.length,
    activePatients: patients.filter(p => p.statut === 'actif').length,
    adherenceMoyenne: Math.round(
      patients.filter(p => p.statut === 'actif')
        .reduce((sum, p) => sum + p.adherence, 0) / 
      patients.filter(p => p.statut === 'actif').length || 0
    ),
    totalAlertes: patients.reduce((sum, p) => sum + p.alertes, 0)
  };

  // Handlers pour les actions patients
  const handleViewDetails = (patient) => {
    setSelectedPatient(patient);
    setShowModal(true);
  };

  const handleCreateProgram = (patient) => {
    console.log('Créer programme pour:', patient.nom);
    // Naviguer vers l'onglet programmes avec le patient pré-sélectionné
    setActiveTab('programmes');
    // TODO: Passer l'ID du patient au composant ProgrammesTab
  };

 

  const handleAddPatient = () => {
    setShowAddPatientModal(true);
  };

    const handleSubmitNewPatient = (newPatient) => {
    // Ajouter le nouveau patient à la liste
    const patientWithId = {
      ...newPatient,
      id: Date.now() // Générer un ID temporaire
    };
    
    setPatients(prev => [...prev, patientWithId]);
    console.log('Nouveau patient ajouté:', patientWithId);
    
    // Optionnel : Afficher une notification de succès
    alert(`Patient ${newPatient.nom} ajouté avec succès !`);
  };

  const handleAcceptPatient = (patient) => {
    // Confirmer l'action
    if (window.confirm(`Accepter le patient ${patient.nom} ?\n\nLe patient passera en statut "Actif" et pourra commencer sa rééducation.`)) {
      // Mettre à jour le statut du patient
      setPatients(prev => prev.map(p => 
        p.id === patient.id 
          ? { ...p, statut: 'actif' }
          : p
      ));
      
      console.log('Patient accepté:', patient.nom);
      alert(`✅ Patient ${patient.nom} accepté avec succès !\n\nVous pouvez maintenant lui créer un programme de rééducation.`);
    }
  };

  const handleRejectPatient = (patient) => {
    // Confirmer l'action avec un message plus fort
    if (window.confirm(`⚠️ Refuser le patient ${patient.nom} ?\n\nCette action changera son statut en "Refusé". Êtes-vous sûr ?`)) {
      // Mettre à jour le statut du patient
      setPatients(prev => prev.map(p => 
        p.id === patient.id 
          ? { ...p, statut: 'refuse' }
          : p
      ));
      
      console.log('Patient refusé:', patient.nom);
      alert(`❌ Patient ${patient.nom} refusé.\n\nLe patient ne pourra pas accéder aux services.`);
    }
  };

  // Rendu conditionnel selon l'onglet actif
  const renderContent = () => {
    switch (activeTab) {
      case 'patients':
        return (
          <>
            {/* Barre de filtres et actions pour les patients */}
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex-1 max-w-md">
                <SearchBar 
                  value={searchTerm} 
                  onChange={setSearchTerm}
                  placeholder="Rechercher un patient par nom ou email..."
                />
              </div>
              
              <FilterDropdown 
                value={statusFilter} 
                onChange={setStatusFilter}
              />
              
              <button 
                onClick={handleAddPatient}
                className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md hover:shadow-lg"
              >
                <Plus className="w-5 h-5" />
                Ajouter un patient
              </button>
            </div>

            {/* Liste des patients */}
            <PatientList 
             patients={filteredPatients} 
             loading={loading}
             onViewDetails={handleViewDetails}
             onCreateProgram={handleCreateProgram}
             onAcceptPatient={handleAcceptPatient}
             onRejectPatient={handleRejectPatient}
/>
          </>
        );

      case 'programmes':
        return <ProgrammesTab />;

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header avec statistiques */}
      <DashboardHeader 
        stats={stats}
      />

      {/* Navigation par onglets */}
      <NavigationTabs 
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Contenu principal (rendu conditionnel) */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {renderContent()}
      </div>

      {/* Modal de détails du patient (affiché si un patient est sélectionné) */}
      {showModal && selectedPatient && (
        <PatientDetailsModal 
          patient={selectedPatient}
          onClose={() => {
            setShowModal(false);
            setSelectedPatient(null);
          }}
          fetchDetails={mockAPI.fetchPatientDetails}
        />
      )}

      {/* Modal d'ajout de patient */}
      <AddPatientModal
        isOpen={showAddPatientModal}
        onClose={() => setShowAddPatientModal(false)}
        onSubmit={handleSubmitNewPatient}
      />
    </div>
  );
}