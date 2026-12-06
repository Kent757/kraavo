import React from "react";
import { StarIcon, CoinIcon, FireComboIcon } from "./GameIcons";
import { sounds } from "./SoundEffects";

export function RoundSummaryModal({
  isOpen,
  stats,
  onPlayAgain,
  onOpenUpgrades
}) {
  if (!isOpen) return null;

  const { score, earnings, servedCount, lostCount, maxCombo } = stats;
  const stars = score >= 500 ? 3 : score >= 250 ? 2 : score >= 80 ? 1 : 0;

  return (
    <div className="summary-modal-backdrop">
      <div className="summary-card-pop">
        <div className="summary-ribbon">
          <h2>🎉 SHIFT COMPLETE! 🎉</h2>
        </div>

        {/* STARS RATING */}
        <div className="summary-stars-row">
          <StarIcon size={44} filled={stars >= 1} />
          <StarIcon size={58} filled={stars >= 2} />
          <StarIcon size={44} filled={stars >= 3} />
        </div>

        {/* METRICS */}
        <div className="summary-stats-box">
          <div className="stat-line">
            <span>Food Coins Earned:</span>
            <b className="earnings-text">
              <CoinIcon size={20} /> +₱{earnings}
            </b>
          </div>
          <div className="stat-line">
            <span>Customers Served:</span>
            <b>{servedCount} 😊</b>
          </div>
          <div className="stat-line">
            <span>Impatient Walkouts:</span>
            <b>{lostCount} 💢</b>
          </div>
          <div className="stat-line">
            <span>Highest Combo:</span>
            <b>
              <FireComboIcon size={18} /> x{maxCombo}
            </b>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="summary-actions">
          <button
            className="summary-btn btn-primary"
            onClick={() => {
              sounds.playClick();
              onPlayAgain();
            }}
          >
            PLAY NEXT SHIFT ↻
          </button>
          <button
            className="summary-btn btn-secondary"
            onClick={() => {
              sounds.playClick();
              onOpenUpgrades();
            }}
          >
            UPGRADE RESTAURANT 🛒
          </button>
        </div>
      </div>
    </div>
  );
}
