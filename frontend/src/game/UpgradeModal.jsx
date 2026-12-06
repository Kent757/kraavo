import React, { useState } from "react";
import {
  BurgerIcon,
  PizzaIcon,
  FriedChickenIcon,
  FriesIcon,
  ColaIcon,
  IceCreamIcon,
  ChefSharkMascotIcon,
  CoinIcon,
  ClockIcon
} from "./GameIcons";
import { sounds } from "./SoundEffects";

export function UpgradeModal({
  isOpen,
  onClose,
  coins,
  unlockedFoods,
  onUnlockFood,
  abilities,
  onUpgradeAbility,
  activeBuff,
  onRefreshBuff
}) {
  const [activeTab, setActiveTab] = useState("FOOD"); // "FOOD" | "ABILITIES" | "PROMOTION"

  if (!isOpen) return null;

  // Recipe catalog matching Image 1
  const foodCatalog = [
    {
      id: "pizza",
      name: "Pizza",
      revenue: 45,
      cost: 270,
      icon: <PizzaIcon size={56} />
    },
    {
      id: "chicken",
      name: "Fried Chicken",
      revenue: 20,
      cost: 160,
      icon: <FriedChickenIcon size={56} />
    },
    {
      id: "fries",
      name: "French Fries",
      revenue: 15,
      cost: 100,
      icon: <FriesIcon size={56} />
    },
    {
      id: "burger",
      name: "Burger",
      revenue: 30,
      cost: 0,
      icon: <BurgerIcon size={56} />
    },
    {
      id: "cola",
      name: "Cola",
      revenue: 5,
      cost: 0,
      icon: <ColaIcon size={56} />
    },
    {
      id: "icecream",
      name: "Ice Cream",
      revenue: 10,
      cost: 0,
      icon: <IceCreamIcon size={56} />
    }
  ];

  // Ability tiers matching Image 2
  const abilityCatalog = [
    {
      id: "customer",
      title: "Customer",
      icon: "🧑‍🍳",
      tiers: [
        { level: 1, desc: "+1 Customer", cost: 500 },
        { level: 2, desc: "+2 Customers Flow", cost: 750 },
        { level: 3, desc: "Customer Waiting Time +3s", cost: 1000 }
      ]
    },
    {
      id: "time",
      title: "Time",
      icon: "⏱️",
      tiers: [
        { level: 1, desc: "Game time extends to 60s per round", cost: 300 },
        { level: 2, desc: "Game time extends to 90s per round", cost: 600 },
        { level: 3, desc: "Game time extends to 120s per round", cost: 1000 }
      ]
    },
    {
      id: "decoration",
      title: "Decoration",
      icon: "⛵",
      tiers: [
        { level: 1, desc: "Total income for each round +5%", cost: 500 },
        { level: 2, desc: "Total income for each round +8%", cost: 800 },
        { level: 3, desc: "Total income for each round +15%", cost: 1200 }
      ]
    }
  ];

  return (
    <div className="upgrade-modal-backdrop" onClick={onClose}>
      <div
        className="upgrade-modal-container"
        onClick={e => e.stopPropagation()}
      >
        {/* MODAL HEADER */}
        <header className="upgrade-header-bar">
          <div className="upgrade-title-tab">
            <h2>Upgrade</h2>
          </div>
          <div className="upgrade-header-right">
            <div className="modal-coin-pill">
              <CoinIcon size={20} />
              <span>{coins}</span>
            </div>
            <button
              className="modal-close-x"
              onClick={() => {
                sounds.playClick();
                onClose();
              }}
              title="Close modal"
            >
              ✕
            </button>
          </div>
        </header>

        {/* MODAL BODY */}
        <div className="upgrade-dialog-body">
          {/* LEFT NAVIGATION TABS */}
          <nav className="upgrade-tabs-nav">
            <button
              className={`upgrade-tab-btn ${activeTab === "FOOD" ? "active-tab" : ""}`}
              onClick={() => {
                sounds.playClick();
                setActiveTab("FOOD");
              }}
            >
              Unlock Food
            </button>
            <button
              className={`upgrade-tab-btn ${activeTab === "ABILITIES" ? "active-tab" : ""}`}
              onClick={() => {
                sounds.playClick();
                setActiveTab("ABILITIES");
              }}
            >
              Upgrade Abilities
            </button>
            <button
              className={`upgrade-tab-btn ${activeTab === "PROMOTION" ? "active-tab" : ""}`}
              onClick={() => {
                sounds.playClick();
                setActiveTab("PROMOTION");
              }}
            >
              Marketing Promotion
            </button>
          </nav>

          {/* RIGHT CONTENT PANEL */}
          <section className="upgrade-content-panel">
            {/* ================= TAB 1: UNLOCK FOOD ================= */}
            {activeTab === "FOOD" && (
              <div className="tab-pane food-pane">
                <div className="banner-tip-bar">
                  <span>✨ Unlock recipes to get more Food Coins.</span>
                </div>

                <div className="food-cards-grid">
                  {foodCatalog.map(food => {
                    const isUnlocked = unlockedFoods.includes(food.id);
                    const canAfford = coins >= food.cost;

                    return (
                      <div
                        key={food.id}
                        className={`food-upgrade-card ${isUnlocked ? "unlocked-card" : "locked-card"}`}
                      >
                        <div className="card-dish-badge">
                          <span className="badge-ring">★ FRIEND FEST ★</span>
                          <div className="card-food-icon">{food.icon}</div>
                        </div>

                        <h3 className="card-food-name">{food.name}</h3>

                        <div className="card-revenue-row">
                          <small>Sales Revenue:</small>
                          <div className="rev-amount">
                            <CoinIcon size={16} />
                            <span>{food.revenue}</span>
                          </div>
                        </div>

                        {isUnlocked ? (
                          <button className="card-btn btn-unlocked" disabled>
                            Unlocked
                          </button>
                        ) : (
                          <button
                            className={`card-btn btn-unlock ${canAfford ? "btn-affordable" : "btn-locked"}`}
                            disabled={!canAfford}
                            onClick={() => {
                              sounds.playCoin();
                              onUnlockFood(food.id, food.cost);
                            }}
                          >
                            <span>Unlock</span>
                            <CoinIcon size={14} />
                            <b>{food.cost}</b>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ================= TAB 2: UPGRADE ABILITIES ================= */}
            {activeTab === "ABILITIES" && (
              <div className="tab-pane abilities-pane">
                <div className="banner-tip-bar">
                  <span>⚡ Boost restaurant speed, customers, and overall shift earnings!</span>
                </div>

                <div className="ability-cards-grid">
                  {abilityCatalog.map(ability => {
                    const curLevel = abilities[ability.id] || 1;
                    const nextTier = ability.tiers.find(t => t.level === curLevel + 1);
                    const isMaxed = !nextTier;
                    const canAfford = nextTier && coins >= nextTier.cost;

                    return (
                      <div key={ability.id} className="ability-card">
                        <div className="ability-header">
                          <div className="ability-avatar-circle">
                            <span className="ability-emoji">{ability.icon}</span>
                          </div>
                          <h4>{ability.title}</h4>
                        </div>

                        <div className="ability-tiers-list">
                          {ability.tiers.map(tier => {
                            const reached = curLevel >= tier.level;
                            return (
                              <div
                                key={tier.level}
                                className={`tier-row ${reached ? "tier-reached" : "tier-locked"}`}
                              >
                                <span className={`tier-badge ${reached ? "badge-pink" : "badge-gray"}`}>
                                  LV{tier.level}
                                </span>
                                <span className="tier-desc">{tier.desc}</span>
                              </div>
                            );
                          })}
                        </div>

                        {isMaxed ? (
                          <button className="card-btn btn-unlocked" disabled>
                            MAX LEVEL
                          </button>
                        ) : (
                          <button
                            className={`card-btn btn-unlock ${canAfford ? "btn-affordable" : "btn-locked"}`}
                            disabled={!canAfford}
                            onClick={() => {
                              sounds.playCheer();
                              onUpgradeAbility(ability.id, nextTier.cost);
                            }}
                          >
                            <span>Unlock</span>
                            <CoinIcon size={14} />
                            <b>{nextTier.cost}</b>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ================= TAB 3: MARKETING PROMOTION ================= */}
            {activeTab === "PROMOTION" && (
              <div className="tab-pane promotion-pane">
                <div className="banner-tip-bar">
                  <span>🦈 Using Marketing Promotion can trigger a random buff.</span>
                </div>

                <div className="promotion-showcase">
                  <div className="mascot-chef-col">
                    <ChefSharkMascotIcon size={140} />
                  </div>

                  <div className="buff-info-col">
                    <div className="buff-bubble-card">
                      <div className="buff-header-row">
                        <div className="thumbs-row">👍 👍 👍</div>
                        <div className="buff-time-badge">
                          <ClockIcon size={16} />
                          <span>11h 51min</span>
                        </div>
                      </div>

                      <h3 className="buff-title">{activeBuff.title}</h3>
                      <p className="buff-desc">{activeBuff.description}</p>
                    </div>

                    <button
                      className="promo-refresh-btn"
                      onClick={() => {
                        sounds.playDing();
                        onRefreshBuff();
                      }}
                    >
                      <span>Refresh Buff: 7h 10min</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
