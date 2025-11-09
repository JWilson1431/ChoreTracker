import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Clock, DollarSign, Plus, Trash2, Edit2, Home, Users, Star, Sparkles, Lock, Unlock } from 'lucide-react';
import './App.css';
import StitchIcon from './stitch.png';
import OtterIcon from './otter2.png';

//Theme configurations for each kid 
const KID_THEMES = {
  nicky: {
    name: 'Nicky',
    gradient: 'from-blue-400 via-teal-400 to-cyan-500',
    cardBg: 'bg-gradient-to-br from-blue-100 to-teal-100',
    buttonColor: 'bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600',
    accentColor: 'text-blue-600',
    icon: OtterIcon,
    emoji: '🦦',
    pattern: 'waves' // waves pattern for water theme
  },
  lily: {
    name: 'Lily',
    gradient: 'from-blue-500 via-indigo-500 to-purple-500',
    cardBg: 'bg-gradient-to-br from-blue-100 to-purple-100',
    buttonColor: 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600',
    accentColor: 'text-purple-600',
    icon: StitchIcon,
    emoji: '🌺',
    pattern: 'tropical' //tropical/island theme for Stitch
  }
};

//Default parent PIN 
const DEFAULT_PARENT_PIN = '1234';

//Decorative background patterns
const BackgroundPattern = ({ pattern, className = '' }) => {
  if (pattern === 'waves') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        <div className="absolute top-10 left-0 right-0 h-24 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute top-32 left-0 right-0 h-32 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-0 right-0 h-28 bg-white opacity-10 rounded-full blur-3xl"></div>
        <span className="absolute top-20 right-20 text-6xl opacity-20">🐚</span>
        <span className="absolute bottom-32 left-20 text-5xl opacity-20">🐟</span>
        <span className="absolute top-40 left-1/4 text-4xl opacity-20">💧</span>
      </div>
    );
  }
  if (pattern === 'tropical') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        <span className="absolute top-10 right-10 text-6xl opacity-20">🌺</span>
        <span className="absolute top-40 left-20 text-5xl opacity-20">🌴</span>
        <span className="absolute bottom-20 right-1/4 text-6xl opacity-20">🌸</span>
        <span className="absolute bottom-40 left-1/3 text-5xl opacity-20">🥥</span>
        <span className="absolute top-1/2 right-1/3 text-4xl opacity-20">🦎</span>
      </div>
    );
  }
  return null;
};

export default function ChoreTracker() {
  const gradients = {
    purple: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)'
    },
    blueTeal: {
      background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    bluePurple: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    slate: {
      background: 'linear-gradient(135deg, #f1f5f9 0%, #cbd5e1 100%)'
    }
  };

  const [view, setView] = useState('select');
  const [chores, setChores] = useState([]);
  const [completions, setCompletions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingChore, setEditingChore] = useState(null);
  const [newChore, setNewChore] = useState({ title: '', amount: '' });
  const [parentPin, setParentPin] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [showPinPrompt, setShowPinPrompt] = useState(false);
  const [pinError, setPinError] = useState('');
  const [isParentAuthenticated, setIsParentAuthenticated] = useState(false);
  const [showPinSettings, setShowPinSettings] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');

  const kids = [
    { id: 'nicky', ...KID_THEMES.nicky },
    { id: 'lily', ...KID_THEMES.lily }
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const choresResult = await window.storage.get('chores');
      const completionsResult = await window.storage.get('completions');
      const pinResult = await window.storage.get('parent_pin');
      
      if (pinResult) {
        setParentPin(pinResult.value);
      } else {
        // Set default PIN
        setParentPin(DEFAULT_PARENT_PIN);
        await window.storage.set('parent_pin', DEFAULT_PARENT_PIN);
      }
      
      if (choresResult) {
        setChores(JSON.parse(choresResult.value));
      } else {
        const defaultChores = [
          { id: '1', title: 'Clean the bathroom', amount: 2.00 },
          { id: '2', title: 'Pick up dog toys from outside', amount: 1.00 },
          { id: '3', title: 'Wipe down the coffee table', amount: 0.50 },
          { id: '4', title: 'Clean bedroom', amount: 1.50 }
        ];
        setChores(defaultChores);
        await window.storage.set('chores', JSON.stringify(defaultChores));
      }
      
      if (completionsResult) {
        setCompletions(JSON.parse(completionsResult.value));
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveChores = async (updatedChores) => {
    try {
      await window.storage.set('chores', JSON.stringify(updatedChores));
      setChores(updatedChores);
    } catch (error) {
      console.error('Error saving chores:', error);
    }
  };

  const saveCompletions = async (updatedCompletions) => {
    try {
      await window.storage.set('completions', JSON.stringify(updatedCompletions));
      setCompletions(updatedCompletions);
    } catch (error) {
      console.error('Error saving completions:', error);
    }
  };

  const updateParentPin = async (newPin) => {
    try {
      await window.storage.set('parent_pin', newPin);
      setParentPin(newPin);
    } catch (error) {
      console.error('Error updating PIN:', error);
    }
  };

  const handleParentAccess = () => {
    setShowPinPrompt(true);
    setPinInput('');
    setPinError('');
  };

  const verifyPin = () => {
    if (pinInput === parentPin) {
      setIsParentAuthenticated(true);
      setShowPinPrompt(false);
      setView('parent');
      setPinInput('');
      setPinError('');
    } else {
      setPinError('Incorrect PIN. Try again!');
      setPinInput('');
    }
  };

  const handlePinKeyPress = (e) => {
    if (e.key === 'Enter') {
      verifyPin();
    }
  };

  const logout = () => {
    setIsParentAuthenticated(false);
    setView('select');
  };

  const addChore = async () => {
    if (newChore.title && newChore.amount) {
      const chore = {
        id: Date.now().toString(),
        title: newChore.title,
        amount: parseFloat(newChore.amount)
      };
      await saveChores([...chores, chore]);
      setNewChore({ title: '', amount: '' });
    }
  };

  const deleteChore = async (id) => {
    await saveChores(chores.filter(c => c.id !== id));
  };

  const updateChore = async () => {
    if (editingChore) {
      await saveChores(chores.map(c => 
        c.id === editingChore.id ? editingChore : c
      ));
      setEditingChore(null);
    }
  };

  const requestApproval = async (kidId, choreId) => {
    const completion = {
      id: Date.now().toString(),
      kidId,
      choreId,
      status: 'pending',
      timestamp: new Date().toISOString()
    };
    await saveCompletions([...completions, completion]);
  };

  const handleApproval = async (completionId, approved) => {
    await saveCompletions(completions.map(c => 
      c.id === completionId ? { ...c, status: approved ? 'approved' : 'rejected' } : c
    ));
  };

  const getKidEarnings = (kidId) => {
    return completions
      .filter(c => c.kidId === kidId && c.status === 'approved')
      .reduce((sum, c) => {
        const chore = chores.find(ch => ch.id === c.choreId);
        return sum + (chore?.amount || 0);
      }, 0);
  };

  const getPendingForKid = (kidId) => {
    return completions.filter(c => c.kidId === kidId && c.status === 'pending');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen" style={gradients.purple}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-white mx-auto mb-4"></div>
          <div className="text-2xl text-white font-semibold">Loading...</div>
        </div>
      </div>
    );
  }

  // PIN Prompt Modal
  if (showPinPrompt) {
    return (
      <div className="min-h-screen p-4 flex items-center justify-center" style={gradients.purple}>
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
          <div className="text-center mb-6">
            <Lock className="mx-auto text-indigo-600 mb-4" size={64} />
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Parent Access</h2>
            <p className="text-gray-600">Enter your PIN to continue</p>
          </div>
          
          <input
            type="password"
            inputMode="numeric"
            maxLength="6"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            onKeyPress={handlePinKeyPress}
            placeholder="Enter PIN"
            autoFocus
            className="w-full p-4 text-2xl text-center border-2 border-gray-300 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all mb-4"
          />
          
          {pinError && (
            <div className="bg-red-50 border-2 border-red-300 text-red-700 px-4 py-3 rounded-lg mb-4 text-center font-semibold">
              {pinError}
            </div>
          )}
          
          <div className="flex gap-3">
            <button
              onClick={() => {
                setShowPinPrompt(false);
                setPinInput('');
                setPinError('');
              }}
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-all"
            >
              Cancel
            </button>
            <button
              onClick={verifyPin}
              className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg"
            >
              Unlock
            </button>
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600 text-center">
              <strong>Default PIN:</strong> 1234<br />
              Change it in the parent dashboard!
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Selection Screen
  if (view === 'select') {
    return (
      <div className="min-h-screen p-4 relative overflow-hidden" style={gradients.purple}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full opacity-10 blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full opacity-10 blur-3xl"></div>
        </div>
        
        <div className="max-w-md mx-auto pt-12 relative z-10">
          <div className="text-center mb-12">
            <div className="text-7xl mb-4">🏠</div>
            <h1 className="text-5xl font-bold text-white mb-2 drop-shadow-lg">
              Chore Tracker
            </h1>
            <p className="text-white text-xl opacity-90">Choose your profile</p>
          </div>
          
          <div className="space-y-4">
            <button
              onClick={handleParentAccess}
              className="w-full bg-white text-gray-800 p-6 rounded-2xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 transform"
            >
              <div className="flex items-center justify-center gap-4">
                <Lock size={36} className="text-indigo-600" />
                <div className="text-left">
                  <div className="text-2xl font-bold">Parent</div>
                  <div className="text-sm text-gray-600">Manage & Approve</div>
                </div>
              </div>
            </button>
            
            {kids.map(kid => (
              <button
                key={kid.id}
                onClick={() => setView(kid.id)}
                className={`w-full bg-white p-6 rounded-2xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 transform`}
              >
                <div className="flex items-center justify-center gap-4">
                  <img
                    src={kid.icon}
                    alt={kid.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div className="text-left">
                    <div className="text-2xl font-bold text-gray-800">{kid.name}</div>
                    <div className="text-lg font-semibold text-green-600">
                      ${getKidEarnings(kid.id).toFixed(2)} earned
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Parent View
  if (view === 'parent' && isParentAuthenticated) {
    const pendingApprovals = completions.filter(c => c.status === 'pending');
    
    return (
      <div className="min-h-screen p-4" style={gradients.slate}>
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 flex items-center gap-3">
                <Users className="text-indigo-600" size={40} />
                Parent Dashboard
              </h1>
              <p className="text-gray-600 mt-1">Manage chores and approve completions</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowPinSettings(!showPinSettings)}
                className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-3 rounded-xl hover:from-yellow-600 hover:to-orange-600 transition-all shadow-lg font-semibold flex items-center gap-2"
              >
                <Lock size={20} />
                Change PIN
              </button>
              <button
                onClick={logout}
                className="bg-gradient-to-r from-gray-600 to-gray-700 text-white px-6 py-3 rounded-xl hover:from-gray-700 hover:to-gray-800 transition-all shadow-lg font-semibold"
              >
                ← Logout
              </button>
            </div>
          </div>

          {/* PIN Settings */}
          {showPinSettings && (
            <div className="bg-yellow-50 border-2 border-yellow-400 rounded-2xl p-6 mb-6 shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-800">Change Parent PIN</h3>
              <div className="flex gap-3 mb-3">
                <input
                  type="password"
                  inputMode="numeric"
                  placeholder="New PIN"
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value)}
                  className="flex-1 p-3 border-2 border-gray-300 rounded-lg"
                />
                <input
                  type="password"
                  inputMode="numeric"
                  placeholder="Confirm PIN"
                  value={confirmPin}
                  onChange={(e) => setConfirmPin(e.target.value)}
                  className="flex-1 p-3 border-2 border-gray-300 rounded-lg"
                />
                <button
                  onClick={() => {
                    if (newPin && newPin === confirmPin) {
                      updateParentPin(newPin);
                      setNewPin('');
                      setConfirmPin('');
                      setShowPinSettings(false);
                      alert('PIN updated successfully!');
                    } else {
                      alert('PINs do not match!');
                    }
                  }}
                  className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-600 hover:to-green-700"
                >
                  Save
                </button>
              </div>
              <p className="text-sm text-gray-600">
                Current PIN: {parentPin} • Use 4-6 digits for best security
              </p>
            </div>
          )}

          {/* Kids Earnings Summary */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {kids.map(kid => (
              <div key={kid.id} className={`${kid.cardBg} p-6 rounded-2xl shadow-lg border-2 border-white`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <img
                        src={kid.icon}
                        alt={kid.name}
                        className="w-12 h-12 rounded-full"
                      />
                      <h3 className="text-2xl font-bold text-gray-800">{kid.name}</h3>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">Total Earnings</p>
                    <p className="text-4xl font-bold text-green-600">
                      ${getKidEarnings(kid.id).toFixed(2)}
                    </p>
                  </div>
                  <DollarSign size={64} className="text-green-500 opacity-20" />
                </div>
              </div>
            ))}
          </div>

          {/* Pending Approvals */}
          {pendingApprovals.length > 0 && (
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-400 rounded-2xl p-6 mb-8 shadow-lg">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-3 text-gray-800">
                <Clock className="text-yellow-600" size={32} />
                Pending Approvals
                <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold">
                  {pendingApprovals.length}
                </span>
              </h2>
              <div className="space-y-3">
                {pendingApprovals.map(completion => {
                  const chore = chores.find(c => c.id === completion.choreId);
                  const kid = kids.find(k => k.id === completion.kidId);
                  return (
                    <div key={completion.id} className="bg-white p-5 rounded-xl flex justify-between items-center shadow-md hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-4">
                        <img
                          src={kid?.icon}
                          alt={kid?.name}
                          className="w-10 h-10 rounded-full"
                        />
                        <div>
                          <p className="font-bold text-lg text-gray-800">{kid?.name}</p>
                          <p className="text-gray-700">{chore?.title}</p>
                          <p className="text-green-600 font-bold text-xl">${chore?.amount.toFixed(2)}</p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleApproval(completion.id, true)}
                          className="bg-gradient-to-r from-green-500 to-green-600 text-white p-3 rounded-xl hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                        >
                          <CheckCircle size={28} />
                        </button>
                        <button
                          onClick={() => handleApproval(completion.id, false)}
                          className="bg-gradient-to-r from-red-500 to-red-600 text-white p-3 rounded-xl hover:from-red-600 hover:to-red-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                        >
                          <XCircle size={28} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Manage Chores */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Manage Chores</h2>
            
            {/* Add New Chore */}
            <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-200">
              <h3 className="font-bold text-lg mb-4 text-gray-800">Add New Chore</h3>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Chore name"
                  value={newChore.title}
                  onChange={(e) => setNewChore({...newChore, title: e.target.value})}
                  className="flex-1 p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                />
                <input
                  type="number"
                  step="0.25"
                  placeholder="$0.00"
                  value={newChore.amount}
                  onChange={(e) => setNewChore({...newChore, amount: e.target.value})}
                  className="w-32 p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                />
                <button
                  onClick={addChore}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl font-semibold flex items-center gap-2"
                >
                  <Plus size={24} />
                  Add
                </button>
              </div>
            </div>

            {/* Chore List */}
            <div className="space-y-3">
              {chores.map(chore => (
                <div key={chore.id} className="flex justify-between items-center p-4 border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:shadow-md transition-all bg-gradient-to-r from-gray-50 to-white">
                  {editingChore?.id === chore.id ? (
                    <>
                      <input
                        type="text"
                        value={editingChore.title}
                        onChange={(e) => setEditingChore({...editingChore, title: e.target.value})}
                        className="flex-1 p-3 border-2 border-gray-300 rounded-lg mr-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      />
                      <input
                        type="number"
                        step="0.25"
                        value={editingChore.amount}
                        onChange={(e) => setEditingChore({...editingChore, amount: parseFloat(e.target.value)})}
                        className="w-32 p-3 border-2 border-gray-300 rounded-lg mr-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      />
                      <button
                        onClick={updateChore}
                        className="bg-gradient-to-r from-green-500 to-green-600 text-white px-5 py-3 rounded-lg hover:from-green-600 hover:to-green-700 font-semibold shadow-lg"
                      >
                        Save
                      </button>
                    </>
                  ) : (
                    <>
                      <div>
                        <p className="font-semibold text-lg text-gray-800">{chore.title}</p>
                        <p className="text-green-600 font-bold text-xl">${chore.amount.toFixed(2)}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setEditingChore(chore)}
                          className="text-blue-600 p-3 hover:bg-blue-50 rounded-lg transition-all"
                        >
                          <Edit2 size={24} />
                        </button>
                        <button
                          onClick={() => deleteChore(chore.id)}
                          className="text-red-600 p-3 hover:bg-red-50 rounded-lg transition-all"
                        >
                          <Trash2 size={24} />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Kid View
  const currentKid = kids.find(k => k.id === view);
  const kidPending = getPendingForKid(view);
  const kidEarnings = getKidEarnings(view);
  const kidGradient = view === 'nicky' ? gradients.blueTeal : gradients.bluePurple;

  return (
     <div className="min-h-screen p-4 relative overflow-hidden" style={kidGradient}>
      <BackgroundPattern pattern={currentKid.pattern} className="z-0" />

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <img
             src={currentKid.icon}
              alt={currentKid.name}
              className="w-16 h-16 rounded-full drop-shadow-lg"
            />
            <div>
              <h1 className="text-4xl font-bold text-white drop-shadow-lg">{currentKid.name}'s Chores</h1>
              <p className="text-white text-lg opacity-90">Complete chores to earn money! {currentKid.emoji}</p>
            </div>
          </div>
          <button
            onClick={() => setView('select')}
            className="bg-white bg-opacity-30 backdrop-blur-sm text-white px-6 py-3 rounded-xl hover:bg-opacity-40 transition-all shadow-lg font-semibold border-2 border-white border-opacity-40"
          >
            ← Back
          </button>
        </div>

        {/* Earnings Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8 transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-lg mb-2 font-medium">Your Total Earnings</p>
              <p className="text-6xl font-bold text-green-600 drop-shadow-sm">${kidEarnings.toFixed(2)}</p>
              <p className="text-gray-500 mt-2">Keep up the great work!</p>
            </div>
            <div className="relative">
              <DollarSign size={80} className="text-green-500 opacity-20" />
              <div className="absolute inset-0 flex items-center justify-center text-5xl">
                {currentKid.emoji}
              </div>
            </div>
          </div>
        </div>

        {/* Pending Requests */}
        {kidPending.length > 0 && (
          <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-2xl shadow-xl p-6 mb-8 border-4 border-yellow-300">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-3 text-gray-800">
              <Clock className="text-yellow-600" size={32} />
              Waiting for Parent Approval
              <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm">
                {kidPending.length}
              </span>
            </h2>
            <div className="space-y-2">
              {kidPending.map(completion => {
                const chore = chores.find(c => c.id === completion.choreId);
                return (
                  <div key={completion.id} className="bg-yellow-50 p-4 rounded-xl flex items-center gap-3">
                    <Clock className="text-yellow-600" size={24} />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{chore?.title}</p>
                      <p className="text-green-600 font-bold">${chore?.amount.toFixed(2)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Available Chores */}
        <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-2xl shadow-xl p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
            Available Chores
            <span className="text-2xl">{currentKid.emoji}</span>
          </h2>
          <div className="space-y-4">
            {chores.map(chore => {
              const alreadyPending = kidPending.some(c => c.choreId === chore.id);
              return (
                <div key={chore.id} className="bg-gradient-to-r from-white to-gray-50 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all border-2 border-gray-100">
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <h3 className="font-bold text-2xl text-gray-800 mb-2">{chore.title}</h3>
                      <div className="flex items-center gap-2">
                        <DollarSign className="text-green-600" size={28} />
                        <p className="text-3xl font-bold text-green-600">{chore.amount.toFixed(2)}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => requestApproval(view, chore.id)}
                      disabled={alreadyPending}
                      className={`px-8 py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform ${
                        alreadyPending
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : `${currentKid.buttonColor} text-white hover:scale-105 hover:shadow-xl`
                      }`}
                    >
                      {alreadyPending ? '⏳ Pending' : '✓ Done!'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}