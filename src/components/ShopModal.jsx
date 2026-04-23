import React from 'react';
import { X, Coins } from 'lucide-react';
import { PETS } from '../data/pets';
import './ShopModal.css';

export function ShopModal({ isOpen, onClose, coins, ownedPets, onBuyPet }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel">
        <button className="close-btn" onClick={onClose}>
          <X size={24} />
        </button>
        
        <div className="modal-header">
          <h2>Evcil Hayvan Mağazası</h2>
          <div className="coin-display shop-coins">
            <Coins size={20} color="#e8c361" />
            <span>{coins}</span>
          </div>
        </div>

        <div className="pets-grid">
          {PETS.map(pet => {
            const isOwned = ownedPets.includes(pet.id);
            const canAfford = coins >= pet.price;

            return (
              <div key={pet.id} className={`pet-card ${isOwned ? 'owned' : ''}`}>
                <div className="pet-icon-container">
                  <span className="pet-icon">{pet.icon}</span>
                </div>
                <div className="pet-info">
                  <h3>{pet.name}</h3>
                  <p>{pet.description}</p>
                </div>
                <div className="pet-action">
                  {isOwned ? (
                    <span className="owned-badge">Sahiplenildi</span>
                  ) : (
                    <button 
                      className={`buy-btn ${canAfford ? 'can-buy' : 'cannot-buy'}`}
                      onClick={() => canAfford && onBuyPet(pet)}
                      disabled={!canAfford}
                    >
                      {pet.price} <Coins size={14} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
