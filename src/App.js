import React, { useState } from 'react';

// ============================================
// COMPOSANT PRINCIPAL - APP
// ============================================
const App = () => {
  const [currentPage, setCurrentPage] = useState('login');
  const [currentRole, setCurrentRole] = useState(null);
  const [user, setUser] = useState(null);

  const handleLogin = (email, password, role) => {
    // Simulation de connexion
    setUser({ email, role });
    setCurrentRole(role);
    setCurrentPage(`${role}-dashboard`);
  };

  const handleRegister = (userData) => {
    // Simulation d'inscription
    setUser(userData);
    setCurrentRole(userData.role);
    setCurrentPage(`${userData.role}-dashboard`);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentRole(null);
    setCurrentPage('login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/* Pattern berbère en arrière-plan */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, #D4A574 35px, #D4A574 70px),
                           repeating-linear-gradient(-45deg, transparent, transparent 35px, #8B9B6B 35px, #8B9B6B 70px)`
        }}></div>
      </div>

      {/* Contenu principal */}
      <div className="relative z-10">
        {currentPage === 'login' && <LoginPage onLogin={handleLogin} onNavigate={setCurrentPage} />}
        {currentPage === 'register' && <RegisterPage onRegister={handleRegister} onNavigate={setCurrentPage} />}
        {currentPage === 'admin-dashboard' && <AdminDashboard user={user} onLogout={handleLogout} />}
        {currentPage === 'cooperative-dashboard' && <CooperativeDashboard user={user} onLogout={handleLogout} />}
        {currentPage === 'client-dashboard' && <ClientDashboard user={user} onLogout={handleLogout} />}
      </div>
    </div>
  );
};

// ============================================
// PAGE DE CONNEXION
// ============================================
const LoginPage = ({ onLogin, onNavigate }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'client'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(formData.email, formData.password, formData.role);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo et titre */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-600 to-red-600 rounded-full mb-4 shadow-lg">
            <span className="text-4xl">🏺</span>
          </div>
          <h1 className="text-4xl font-bold text-blue-900 mb-2">Terroir Maroc</h1>
          <p className="text-gray-600">Plateforme de Valorisation des Coopératives</p>
        </div>

        {/* Formulaire de connexion */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 border-4 border-orange-100">
          <h2 className="text-2xl font-bold text-blue-900 mb-6 text-center">Connexion</h2>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-blue-900 mb-2">
                Email
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 border-2 border-orange-200 rounded-lg focus:border-orange-500 focus:ring-4 focus:ring-orange-100 outline-none transition-all"
                placeholder="votre.email@exemple.com"
              />
            </div>

            {/* Mot de passe */}
            <div>
              <label className="block text-sm font-semibold text-blue-900 mb-2">
                Mot de passe
              </label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full px-4 py-3 border-2 border-orange-200 rounded-lg focus:border-orange-500 focus:ring-4 focus:ring-orange-100 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>

            {/* Sélection du rôle */}
            <div>
              <label className="block text-sm font-semibold text-blue-900 mb-2">
                Je suis
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: 'admin'})}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.role === 'admin'
                      ? 'bg-gradient-to-br from-orange-600 to-red-600 text-white border-blue-800 shadow-lg scale-105'
                      : 'bg-white border-orange-200 text-gray-700 hover:border-orange-400'
                  }`}
                >
                  <div className="text-2xl mb-1">👨‍💼</div>
                  <div className="text-xs font-semibold">Admin</div>
                </button>
                
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: 'cooperative'})}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.role === 'cooperative'
                      ? 'bg-gradient-to-br from-orange-600 to-red-600 text-white border-blue-800 shadow-lg scale-105'
                      : 'bg-white border-orange-200 text-gray-700 hover:border-orange-400'
                  }`}
                >
                  <div className="text-2xl mb-1">🤝</div>
                  <div className="text-xs font-semibold">Coopérative</div>
                </button>
                
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: 'client'})}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.role === 'client'
                      ? 'bg-gradient-to-br from-orange-600 to-red-600 text-white border-blue-800 shadow-lg scale-105'
                      : 'bg-white border-orange-200 text-gray-700 hover:border-orange-400'
                  }`}
                >
                  <div className="text-2xl mb-1">🛍️</div>
                  <div className="text-xs font-semibold">Client</div>
                </button>
              </div>
            </div>

            {/* Bouton de connexion */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold py-3 px-6 rounded-lg hover:from-orange-700 hover:to-red-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Se connecter →
            </button>
          </form>

          {/* Lien vers inscription */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Pas encore de compte ?{' '}
              <button
                onClick={() => onNavigate('register')}
                className="text-orange-600 font-bold hover:text-orange-800 underline"
              >
                S'inscrire
              </button>
            </p>
          </div>
        </div>

        {/* Informations supplémentaires */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>🇲🇦 Valorisons ensemble l'authenticité marocaine</p>
        </div>
      </div>
    </div>
  );
};

// ============================================
// PAGE D'INSCRIPTION
// ============================================
const RegisterPage = ({ onRegister, onNavigate }) => {
  const [formData, setFormData] = useState({
    role: 'client',
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    region: '',
    specialty: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }
    onRegister(formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 py-12">
      <div className="w-full max-w-2xl">
        {/* Logo et titre */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-600 to-red-600 rounded-full mb-4 shadow-lg">
            <span className="text-4xl">🏺</span>
          </div>
          <h1 className="text-4xl font-bold text-blue-900 mb-2">Créer un compte</h1>
          <p className="text-gray-600">Rejoignez la communauté Terroir Maroc</p>
        </div>

        {/* Formulaire d'inscription */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 border-4 border-orange-100">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Sélection du type de compte */}
            <div>
              <label className="block text-sm font-semibold text-blue-900 mb-3">
                Type de compte
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: 'admin'})}
                  className={`p-5 rounded-lg border-2 transition-all ${
                    formData.role === 'admin'
                      ? 'bg-gradient-to-br from-orange-600 to-red-600 text-white border-blue-800 shadow-lg scale-105'
                      : 'bg-white border-orange-200 text-gray-700 hover:border-orange-400'
                  }`}
                >
                  <div className="text-3xl mb-2">👨‍💼</div>
                  <div className="text-sm font-semibold">Admin</div>
                </button>
                
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: 'cooperative'})}
                  className={`p-5 rounded-lg border-2 transition-all ${
                    formData.role === 'cooperative'
                      ? 'bg-gradient-to-br from-orange-600 to-red-600 text-white border-blue-800 shadow-lg scale-105'
                      : 'bg-white border-orange-200 text-gray-700 hover:border-orange-400'
                  }`}
                >
                  <div className="text-3xl mb-2">🤝</div>
                  <div className="text-sm font-semibold">Coopérative</div>
                </button>
                
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: 'client'})}
                  className={`p-5 rounded-lg border-2 transition-all ${
                    formData.role === 'client'
                      ? 'bg-gradient-to-br from-orange-600 to-red-600 text-white border-blue-800 shadow-lg scale-105'
                      : 'bg-white border-orange-200 text-gray-700 hover:border-orange-400'
                  }`}
                >
                  <div className="text-3xl mb-2">🛍️</div>
                  <div className="text-sm font-semibold">Client</div>
                </button>
              </div>
            </div>

            {/* Champs selon le rôle */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-blue-900 mb-2">
                  {formData.role === 'cooperative' ? 'Nom de la coopérative' : 'Nom complet'}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-orange-200 rounded-lg focus:border-orange-500 focus:ring-4 focus:ring-orange-100 outline-none transition-all"
                  placeholder={formData.role === 'cooperative' ? 'Coopérative Aknari' : 'Votre nom'}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-blue-900 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-orange-200 rounded-lg focus:border-orange-500 focus:ring-4 focus:ring-orange-100 outline-none transition-all"
                  placeholder="email@exemple.com"
                />
              </div>
            </div>

            {/* Champs spécifiques à la coopérative */}
            {formData.role === 'cooperative' && (
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-blue-900 mb-2">
                    Région
                  </label>
                  <select
                    required
                    value={formData.region}
                    onChange={(e) => setFormData({...formData, region: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-orange-200 rounded-lg focus:border-orange-500 focus:ring-4 focus:ring-orange-100 outline-none transition-all"
                  >
                    <option value="">Choisir une région</option>
                    <option value="Essaouira">Essaouira</option>
                    <option value="Taliouine">Taliouine</option>
                    <option value="Midelt">Midelt</option>
                    <option value="Meknès">Meknès</option>
                    <option value="Azilal">Azilal</option>
                    <option value="Fès">Fès</option>
                    <option value="Marrakech">Marrakech</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-blue-900 mb-2">
                    Spécialité
                  </label>
                  <select
                    required
                    value={formData.specialty}
                    onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-orange-200 rounded-lg focus:border-orange-500 focus:ring-4 focus:ring-orange-100 outline-none transition-all"
                  >
                    <option value="">Choisir une spécialité</option>
                    <option value="Huile d'argan">Huile d'argan</option>
                    <option value="Safran">Safran</option>
                    <option value="Huile d'olive">Huile d'olive</option>
                    <option value="Miel">Miel</option>
                    <option value="Artisanat">Artisanat</option>
                    <option value="Épices">Épices</option>
                  </select>
                </div>
              </div>
            )}

            {/* Mots de passe */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-blue-900 mb-2">
                  Mot de passe
                </label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-orange-200 rounded-lg focus:border-orange-500 focus:ring-4 focus:ring-orange-100 outline-none transition-all"
                  placeholder="••••••••"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-blue-900 mb-2">
                  Confirmer le mot de passe
                </label>
                <input
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-orange-200 rounded-lg focus:border-orange-500 focus:ring-4 focus:ring-orange-100 outline-none transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Bouton d'inscription */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold py-3 px-6 rounded-lg hover:from-orange-700 hover:to-red-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Créer mon compte
            </button>
          </form>

          {/* Lien vers connexion */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Déjà inscrit ?{' '}
              <button
                onClick={() => onNavigate('login')}
                className="text-orange-600 font-bold hover:text-orange-800 underline"
              >
                Se connecter
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// DASHBOARD ADMIN
// ============================================
const AdminDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-green-800 text-white shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center text-2xl">
                🏺
              </div>
              <div>
                <h1 className="text-2xl font-bold">Terroir Maroc - Admin</h1>
                <p className="text-sm opacity-90">{user.email}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition-all"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="bg-white shadow-lg border-b-4 border-orange-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto py-4">
            {['dashboard', 'cooperatives', 'stock', 'production', 'marketing', 'ventes'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-orange-100'
                }`}
              >
                {tab === 'dashboard' && '📊 Tableau de bord'}
                {tab === 'cooperatives' && '🏢 Coopératives'}
                {tab === 'stock' && '📦 Stock'}
                {tab === 'production' && '⚙️ Production'}
                {tab === 'marketing' && '📈 Marketing'}
                {tab === 'ventes' && '💰 Ventes'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Contenu */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid md:grid-cols-4 gap-6">
              <StatCard title="Coopératives actives" value="47" subtitle="+5 ce mois" icon="🏢" color="blue" />
              <StatCard title="Stock total" value="2.4T" subtitle="Matières premières" icon="📦" color="orange" />
              <StatCard title="Produits finis" value="156" subtitle="Prêts à la vente" icon="✅" color="green" />
              <StatCard title="CA ce mois" value="1.2M" subtitle="MAD" icon="💰" color="purple" />
            </div>

            {/* Activités */}
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-600">
              <h2 className="text-2xl font-bold text-blue-900 mb-4">Activités récentes</h2>
              <div className="space-y-3">
                <Alert type="success" message="15 nouvelles commandes aujourd'hui" />
                <Alert type="info" message="3 coopératives en attente de validation" />
                <Alert type="warning" message="Stock faible pour Safran Taliouine" />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'cooperatives' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-blue-900">Gestion des Coopératives</h2>
              <button
                onClick={() => setShowModal(true)}
                className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all"
              >
                ➕ Ajouter
              </button>
            </div>
            <CooperativesTable />
          </div>
        )}

        {activeTab === 'stock' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-blue-900">Gestion du Stock</h2>
              <button className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all">
                🛒 Nouvel achat
              </button>
            </div>
            <StockTable />
          </div>
        )}

        {activeTab === 'production' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-blue-900">Transformation & Production</h2>
                <button className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all">
                  ⚙️ Nouvelle production
                </button>
              </div>
              <ProductionGrid />
            </div>
          </div>
        )}

        {activeTab === 'marketing' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-blue-900 mb-6">Marketing & Communication</h2>
            <div className="space-y-4">
              <Alert type="success" message="📱 Campagne 'Ramadan 2026' - 1250 vues - 45 conversions" />
              <button className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all">
                📢 Nouvelle campagne
              </button>
            </div>
          </div>
        )}

        {activeTab === 'ventes' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <StatCard title="E-commerce" value="450" subtitle="Commandes" icon="🛍️" color="blue" />
              <StatCard title="B2B" value="125" subtitle="Partenaires actifs" icon="🤝" color="orange" />
              <StatCard title="Export" value="35" subtitle="Pays" icon="🌍" color="green" />
            </div>
          </div>
        )}
      </div>

      {/* Modal exemple */}
      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <h3 className="text-2xl font-bold text-blue-900 mb-4">Ajouter une coopérative</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Nom de la coopérative"
              className="w-full px-4 py-3 border-2 border-orange-200 rounded-lg focus:border-orange-500 outline-none"
            />
            <input
              type="text"
              placeholder="Région"
              className="w-full px-4 py-3 border-2 border-orange-200 rounded-lg focus:border-orange-500 outline-none"
            />
            <button className="w-full px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg font-semibold">
              Ajouter
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ============================================
// DASHBOARD COOPÉRATIVE
// ============================================
const CooperativeDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-800 via-green-700 to-orange-700 text-white shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center text-2xl">
                🤝
              </div>
              <div>
                <h1 className="text-2xl font-bold">Espace Coopérative</h1>
                <p className="text-sm opacity-90">{user.email}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition-all"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="bg-white shadow-lg border-b-4 border-orange-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto py-4">
            {['dashboard', 'products', 'sales', 'profile'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-orange-100'
                }`}
              >
                {tab === 'dashboard' && '📊 Mon espace'}
                {tab === 'products' && '🌾 Mes produits'}
                {tab === 'sales' && '💰 Ventes'}
                {tab === 'profile' && '⚙️ Profil'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Contenu */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-blue-900 mb-4">Bienvenue, Coopérative Aknari</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <StatCard title="Produits actifs" value="8" subtitle="Matières premières" icon="🌾" color="green" />
              <StatCard title="Ventes ce mois" value="45K" subtitle="MAD" icon="💰" color="orange" />
              <StatCard title="Commandes en cours" value="12" subtitle="À préparer" icon="📦" color="blue" />
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-blue-900">Mes Matières Premières</h2>
              <button className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all">
                ➕ Proposer une matière
              </button>
            </div>
            <CooperativeProductsTable />
          </div>
        )}

        {activeTab === 'sales' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-blue-900 mb-6">Historique des Ventes</h2>
            <SalesTable />
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-blue-900 mb-6">Profil de la Coopérative</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-blue-900 mb-2">Nom</label>
                <input
                  type="text"
                  defaultValue="Coopérative Aknari"
                  className="w-full px-4 py-3 border-2 border-orange-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-blue-900 mb-2">Région</label>
                <input
                  type="text"
                  defaultValue="Essaouira"
                  className="w-full px-4 py-3 border-2 border-orange-200 rounded-lg"
                />
              </div>
              <button className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg font-semibold">
                💾 Sauvegarder
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================
// DASHBOARD CLIENT
// ============================================
const ClientDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('catalog');
  const [cart, setCart] = useState([
    { id: 1, name: "Huile d'Argan Pure Bio", price: 550, quantity: 2 },
    { id: 2, name: "Safran Premium (5g)", price: 1600, quantity: 1 }
  ]);

  const totalCart = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-700 via-red-600 to-orange-800 text-white shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white text-orange-600 rounded-full flex items-center justify-center text-2xl">
                🛍️
              </div>
              <div>
                <h1 className="text-2xl font-bold">Terroir Maroc - Boutique</h1>
                <p className="text-sm opacity-90">{user.email}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="px-6 py-2 bg-blue-900 hover:bg-blue-950 rounded-lg font-semibold transition-all"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="bg-white shadow-lg border-b-4 border-orange-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto py-4">
            <button
              onClick={() => setActiveTab('catalog')}
              className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
                activeTab === 'catalog'
                  ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-orange-100'
              }`}
            >
              🛍️ Catalogue
            </button>
            <button
              onClick={() => setActiveTab('cart')}
              className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
                activeTab === 'cart'
                  ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-orange-100'
              }`}
            >
              🛒 Panier ({cart.length})
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
                activeTab === 'orders'
                  ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-orange-100'
              }`}
            >
              📦 Mes commandes
            </button>
          </div>
        </div>
      </div>

      {/* Contenu */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'catalog' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-blue-900">Produits Authentiques du Terroir Marocain</h2>
                <select className="px-4 py-2 border-2 border-orange-200 rounded-lg focus:border-orange-500 outline-none">
                  <option>Tous les produits</option>
                  <option>Huiles & Cosmétiques</option>
                  <option>Épices</option>
                  <option>Artisanat</option>
                </select>
              </div>
              <ProductsGrid />
            </div>
          </div>
        )}

        {activeTab === 'cart' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-blue-900 mb-6">Mon Panier</h2>
            <CartTable cart={cart} setCart={setCart} />
            <div className="mt-8 pt-6 border-t-4 border-orange-600 text-right">
              <div className="text-3xl font-bold text-blue-900 mb-4">
                Total: <span className="text-orange-600">{totalCart} MAD</span>
              </div>
              <button className="px-10 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white text-lg rounded-lg font-bold hover:shadow-2xl transition-all">
                ✓ Valider ma commande
              </button>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-blue-900 mb-6">Mes Commandes</h2>
            <OrdersTable />
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================
// COMPOSANTS RÉUTILISABLES
// ============================================

const StatCard = ({ title, value, subtitle, icon, color }) => {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-700',
    orange: 'from-orange-500 to-red-600',
    green: 'from-green-500 to-green-700',
    purple: 'from-purple-500 to-purple-700'
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-600 hover:shadow-2xl transition-all transform hover:-translate-y-2">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-gray-600 uppercase">{title}</h3>
        <div className={`w-12 h-12 bg-gradient-to-br ${colorClasses[color]} rounded-full flex items-center justify-center text-2xl`}>
          {icon}
        </div>
      </div>
      <div className="text-4xl font-bold text-orange-600 mb-1">{value}</div>
      <div className="text-sm text-gray-500">{subtitle}</div>
    </div>
  );
};

const Alert = ({ type, message }) => {
  const types = {
    success: 'bg-green-50 border-green-500 text-green-800',
    info: 'bg-blue-50 border-blue-500 text-blue-800',
    warning: 'bg-yellow-50 border-yellow-500 text-yellow-800'
  };

  return (
    <div className={`p-4 rounded-lg border-l-4 ${types[type]}`}>
      <p className="font-semibold">{message}</p>
    </div>
  );
};

const Modal = ({ children, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8">
        <button
          onClick={onClose}
          className="float-right text-3xl text-gray-500 hover:text-orange-600 transition-all"
        >
          ×
        </button>
        {children}
      </div>
    </div>
  );
};

const CooperativesTable = () => (
  <div className="overflow-x-auto">
    <table className="w-full">
      <thead className="bg-orange-100 border-b-2 border-orange-600">
        <tr>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Nom</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Région</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Spécialité</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Statut</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200">
        <tr className="hover:bg-orange-50 transition-colors">
          <td className="px-6 py-4">Coopérative Aknari</td>
          <td className="px-6 py-4">Essaouira</td>
          <td className="px-6 py-4">Huile d'argan</td>
          <td className="px-6 py-4"><span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">Certifiée Bio</span></td>
          <td className="px-6 py-4">
            <button className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-all">Détails</button>
          </td>
        </tr>
        <tr className="hover:bg-orange-50 transition-colors">
          <td className="px-6 py-4">Tissage Berbère Atlas</td>
          <td className="px-6 py-4">Midelt</td>
          <td className="px-6 py-4">Tapis artisanaux</td>
          <td className="px-6 py-4"><span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-semibold">Artisan</span></td>
          <td className="px-6 py-4">
            <button className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-all">Détails</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
);

const StockTable = () => (
  <div className="overflow-x-auto">
    <table className="w-full">
      <thead className="bg-orange-100 border-b-2 border-orange-600">
        <tr>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Matière première</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Coopérative</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Quantité</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Prix unitaire</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Statut</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200">
        <tr className="hover:bg-orange-50 transition-colors">
          <td className="px-6 py-4">Huile d'argan bio</td>
          <td className="px-6 py-4">Coopérative Aknari</td>
          <td className="px-6 py-4">250 L</td>
          <td className="px-6 py-4">450 MAD/L</td>
          <td className="px-6 py-4"><span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">En stock</span></td>
        </tr>
      </tbody>
    </table>
  </div>
);

const ProductionGrid = () => (
  <div className="grid md:grid-cols-3 gap-6">
    <div className="bg-white border-2 border-orange-200 rounded-xl overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-2">
      <div className="bg-gradient-to-br from-orange-200 to-yellow-200 h-48 flex items-center justify-center text-6xl">
        🫗
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-blue-900 mb-2">Huile d'Argan Pure</h3>
        <p className="text-sm text-gray-600 mb-2">📍 Essaouira</p>
        <div className="flex gap-2 mb-3">
          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Bio</span>
          <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-semibold">Artisanal</span>
        </div>
        <p className="text-sm mb-2">Production: 150 unités</p>
        <p className="text-sm text-orange-600 font-semibold">Statut: Emballage en cours</p>
      </div>
    </div>
  </div>
);

const CooperativeProductsTable = () => (
  <div className="overflow-x-auto">
    <table className="w-full">
      <thead className="bg-orange-100 border-b-2 border-orange-600">
        <tr>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Produit</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Quantité disponible</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Prix proposé</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Certifications</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Statut</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200">
        <tr className="hover:bg-orange-50 transition-colors">
          <td className="px-6 py-4">Huile d'argan bio</td>
          <td className="px-6 py-4">500 L</td>
          <td className="px-6 py-4">450 MAD/L</td>
          <td className="px-6 py-4"><span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">Bio EU</span></td>
          <td className="px-6 py-4"><span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">Publié</span></td>
        </tr>
      </tbody>
    </table>
  </div>
);

const SalesTable = () => (
  <div className="overflow-x-auto">
    <table className="w-full">
      <thead className="bg-orange-100 border-b-2 border-orange-600">
        <tr>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Date</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Produit</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Quantité</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Montant</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Paiement</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200">
        <tr className="hover:bg-orange-50 transition-colors">
          <td className="px-6 py-4">25 Jan 2026</td>
          <td className="px-6 py-4">Huile d'argan bio</td>
          <td className="px-6 py-4">100 L</td>
          <td className="px-6 py-4 font-bold">45,000 MAD</td>
          <td className="px-6 py-4"><span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">Payé</span></td>
        </tr>
      </tbody>
    </table>
  </div>
);

const ProductsGrid = () => (
  <div className="grid md:grid-cols-3 gap-6">
    {[
      { name: "Huile d'Argan Pure Bio", origin: "Coopérative Aknari - Essaouira", price: 550, icon: "🫗" },
      { name: "Safran Premium", origin: "Coopérative Taliouine", price: 320, icon: "🌸" },
      { name: "Tapis Berbère Handira", origin: "Tissage Atlas - Midelt", price: 2800, icon: "🧶" },
      { name: "Miel de Thym Sauvage", origin: "Coopérative Azilal", price: 180, icon: "🍯" },
      { name: "Huile d'Olive Vierge Extra", origin: "Coopérative Meknès", price: 95, icon: "🫒" },
      { name: "Poterie Traditionnelle", origin: "Artisans Safi", price: 450, icon: "🏺" }
    ].map((product, index) => (
      <div key={index} className="bg-white border-2 border-orange-200 rounded-xl overflow-hidden hover:shadow-2xl hover:border-orange-600 transition-all transform hover:-translate-y-2">
        <div className="bg-gradient-to-br from-orange-200 to-yellow-200 h-48 flex items-center justify-center text-6xl">
          {product.icon}
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-blue-900 mb-2">{product.name}</h3>
          <p className="text-sm text-gray-600 mb-3">📍 {product.origin}</p>
          <div className="flex gap-2 mb-4">
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">Bio</span>
            <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-semibold">Artisanal</span>
          </div>
          <div className="text-2xl font-bold text-orange-600 mb-4">{product.price} MAD</div>
          <button className="w-full py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all">
            🛒 Ajouter au panier
          </button>
        </div>
      </div>
    ))}
  </div>
);

const CartTable = ({ cart, setCart }) => (
  <div className="overflow-x-auto">
    <table className="w-full">
      <thead className="bg-orange-100 border-b-2 border-orange-600">
        <tr>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Produit</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Prix unitaire</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Quantité</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Total</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200">
        {cart.map(item => (
          <tr key={item.id} className="hover:bg-orange-50 transition-colors">
            <td className="px-6 py-4 font-semibold">{item.name}</td>
            <td className="px-6 py-4">{item.price} MAD</td>
            <td className="px-6 py-4">
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => {
                  const newCart = cart.map(i => 
                    i.id === item.id ? {...i, quantity: parseInt(e.target.value)} : i
                  );
                  setCart(newCart);
                }}
                className="w-20 px-3 py-2 border-2 border-orange-200 rounded-lg"
              />
            </td>
            <td className="px-6 py-4 font-bold text-orange-600">{item.price * item.quantity} MAD</td>
            <td className="px-6 py-4">
              <button
                onClick={() => setCart(cart.filter(i => i.id !== item.id))}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all"
              >
                🗑️
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const OrdersTable = () => (
  <div className="overflow-x-auto">
    <table className="w-full">
      <thead className="bg-orange-100 border-b-2 border-orange-600">
        <tr>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">N° Commande</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Date</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Produits</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Montant</th>
          <th className="px-6 py-4 text-left text-sm font-bold text-blue-900">Statut</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200">
        <tr className="hover:bg-orange-50 transition-colors">
          <td className="px-6 py-4 font-mono">#TM-2026-0234</td>
          <td className="px-6 py-4">20 Jan 2026</td>
          <td className="px-6 py-4">Huile d'argan, Miel thym</td>
          <td className="px-6 py-4 font-bold">910 MAD</td>
          <td className="px-6 py-4"><span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">Livrée</span></td>
        </tr>
        <tr className="hover:bg-orange-50 transition-colors">
          <td className="px-6 py-4 font-mono">#TM-2026-0189</td>
          <td className="px-6 py-4">15 Jan 2026</td>
          <td className="px-6 py-4">Tapis Handira</td>
          <td className="px-6 py-4 font-bold">2,800 MAD</td>
          <td className="px-6 py-4"><span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">En transit</span></td>
        </tr>
      </tbody>
    </table>
  </div>
);

export default App;