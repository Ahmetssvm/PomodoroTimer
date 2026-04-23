import React, { useState, useEffect, useRef } from 'react';
import { Coins, Store } from 'lucide-react';
import { TimerDisplay } from './components/TimerDisplay';
import { ModeSelector } from './components/ModeSelector';
import { Controls } from './components/Controls';
import { ShopModal } from './components/ShopModal';
import { PETS } from './data/pets';
import './App.css';

const MODES = {
  POMODORO: { id: 'pomodoro', label: 'Pomodoro', duration: 25 * 60, color: 'var(--color-pomodoro)' },
  SHORT_BREAK: { id: 'shortBreak', label: 'Kısa Mola', duration: 5 * 60, color: 'var(--color-short-break)' },
  LONG_BREAK: { id: 'longBreak', label: 'Uzun Mola', duration: 15 * 60, color: 'var(--color-long-break)' },
};

function App() {
  const [activeMode, setActiveMode] = useState(MODES.POMODORO);
  const [timeLeft, setTimeLeft] = useState(MODES.POMODORO.duration);
  const [isRunning, setIsRunning] = useState(false);
  const [coins, setCoins] = useState(() => {
    const saved = localStorage.getItem('pomodoro_coins');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [ownedPets, setOwnedPets] = useState(() => {
    const saved = localStorage.getItem('pomodoro_pets');
    return saved ? JSON.parse(saved) : [];
  });
  const [isShopOpen, setIsShopOpen] = useState(false);
  const lastCoinTime = useRef(null);

  useEffect(() => {
    localStorage.setItem('pomodoro_coins', coins.toString());
  }, [coins]);

  useEffect(() => {
    localStorage.setItem('pomodoro_pets', JSON.stringify(ownedPets));
  }, [ownedPets]);

  useEffect(() => {
    document.documentElement.style.setProperty('--active-color', activeMode.color);
    document.documentElement.style.setProperty('--shadow-glow', `0 0 40px ${activeMode.color}33`);
  }, [activeMode]);

  useEffect(() => {
    let interval;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  useEffect(() => {
    // Earn 1 coin every minute during pomodoro
    if (isRunning && activeMode.id === 'pomodoro' && timeLeft % 60 === 0 && timeLeft !== activeMode.duration) {
      if (lastCoinTime.current !== timeLeft) {
        setCoins(c => c + 1);
        lastCoinTime.current = timeLeft;
      }
    }
  }, [timeLeft, isRunning, activeMode]);

  const handleModeChange = (modeId) => {
    const newMode = Object.values(MODES).find((m) => m.id === modeId);
    setActiveMode(newMode);
    setTimeLeft(newMode.duration);
    setIsRunning(false);
  };

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setTimeLeft(activeMode.duration);
    setIsRunning(false);
  };

  const handleBuyPet = (pet) => {
    if (coins >= pet.price && !ownedPets.includes(pet.id)) {
      setCoins(prev => prev - pet.price);
      setOwnedPets(prev => [...prev, pet.id]);
    }
  };

  const progress = ((activeMode.duration - timeLeft) / activeMode.duration) * 100;

  // Get owned pets objects
  const ownedPetObjects = ownedPets.map(id => PETS.find(p => p.id === id)).filter(Boolean);

  return (
    <>
      <div className="app-bg-glow"></div>

      <div className="top-bar">
        <div className="coin-display glass-panel">
          <Coins size={20} color="#e8c361" />
          <span>{coins}</span>
        </div>
        <button className="shop-btn glass-panel" onClick={() => setIsShopOpen(true)}>
          <Store size={20} />
          <span>Mağaza</span>
        </button>
      </div>

      <main className="app-container glass-panel">
        <header>
          <h1>POMODORO</h1>
        </header>

        <ModeSelector
          modes={Object.values(MODES)}
          activeModeId={activeMode.id}
          onModeChange={handleModeChange}
        />

        <TimerDisplay
          timeLeft={timeLeft}
          progress={progress}
          activeColor={activeMode.color}
        />

        <Controls
          isRunning={isRunning}
          onStartPause={handleStartPause}
          onReset={handleReset}
          activeColor={activeMode.color}
        />

        {ownedPetObjects.length > 0 && (
          <div className="owned-pets-display">
            {ownedPetObjects.map(pet => (
              <div key={pet.id} className="owned-pet-icon" title={pet.name}>
                {pet.icon}
              </div>
            ))}
          </div>
        )}
      </main>

      <ShopModal
        isOpen={isShopOpen}
        onClose={() => setIsShopOpen(false)}
        coins={coins}
        ownedPets={ownedPets}
        onBuyPet={handleBuyPet}
      />
    </>
  );
}

export default App;
