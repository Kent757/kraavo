import React, { useState, useEffect, useCallback } from "react";
import { CustomerQueue } from "./CustomerQueue";
import { KitchenCounter } from "./KitchenCounter";
import { UpgradeModal } from "./UpgradeModal";
import { RoundSummaryModal } from "./RoundSummaryModal";
import { RecipeGuideModal } from "./RecipeGuideModal";
import {
  ClockIcon,
  CoinIcon,
  FireComboIcon
} from "./GameIcons";
import { sounds } from "./SoundEffects";
import "./RestaurantArcade.css";

const FOOD_PRICES = {
  burger: 30,
  cola: 5,
  icecream: 10,
  fries: 15,
  chicken: 20,
  pizza: 45
};

const MARKETING_BUFFS = [
  {
    id: "time_boost",
    title: "Increase Game Time Per Round",
    description: "(Limited Time) Game additional time +15s per round!",
    timeBonus: 15,
    tipBonus: 0,
    cookSpeedBonus: 1.0
  },
  {
    id: "speedy_kitchen",
    title: "Super Chef Heatwave",
    description: "Fryers, oven and grill cook 25% faster!",
    timeBonus: 0,
    tipBonus: 0,
    cookSpeedBonus: 1.3
  },
  {
    id: "golden_tips",
    title: "Generous Ocean Guests",
    description: "All customers pay +20% bonus Food Coin tips!",
    timeBonus: 0,
    tipBonus: 0.2,
    cookSpeedBonus: 1.0
  }
];

export function RestaurantArcade({ onToggle3DMode }) {
  // Persistence & Currencies
  const [coins, setCoins] = useState(() => {
    const saved = localStorage.getItem("kraavo_coins");
    return saved !== null ? parseInt(saved, 10) : 180;
  });

  const [unlockedFoods, setUnlockedFoods] = useState(() => {
    const saved = localStorage.getItem("kraavo_unlocked_foods");
    return saved !== null
      ? JSON.parse(saved)
      : ["burger", "cola", "icecream"];
  });

  const [abilities, setAbilities] = useState(() => {
    const saved = localStorage.getItem("kraavo_abilities");
    return saved !== null
      ? JSON.parse(saved)
      : { customer: 1, time: 2, decoration: 1 };
  });

  const [activeBuff, setActiveBuff] = useState(MARKETING_BUFFS[0]);

  // Round Gameplay State
  const getRoundDuration = useCallback(() => {
    const base = abilities.time === 1 ? 60 : abilities.time === 2 ? 90 : 120;
    return base + (activeBuff?.timeBonus || 0);
  }, [abilities.time, activeBuff]);

  const [roundSeconds, setRoundSeconds] = useState(getRoundDuration);
  const [roundActive, setRoundActive] = useState(true);
  const [roundEarnings, setRoundEarnings] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [servedCount, setServedCount] = useState(0);
  const [lostCount, setLostCount] = useState(0);
  const [score, setScore] = useState(0);

  // Modals
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showSummaryModal, setShowSummaryModal] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Save changes
  useEffect(() => {
    localStorage.setItem("kraavo_coins", coins.toString());
  }, [coins]);

  useEffect(() => {
    localStorage.setItem("kraavo_unlocked_foods", JSON.stringify(unlockedFoods));
  }, [unlockedFoods]);

  useEffect(() => {
    localStorage.setItem("kraavo_abilities", JSON.stringify(abilities));
  }, [abilities]);

  // Kitchen Appliances State
  const [stationsState, setStationsState] = useState({
    drinks: { pouring: false, readyCount: 1 },
    iceCreams: { swirling: false, readyCount: 1 },
    fryer: {
      chickenCooking: false,
      chickenProgress: 0,
      friesCooking: false,
      friesProgress: 0
    },
    pizzaOven: {
      baking: false,
      progress: 0
    },
    burgerGrill: {
      slots: [
        { status: "COOKED", progress: 100 },
        { status: "EMPTY", progress: 0 },
        { status: "EMPTY", progress: 0 },
        { status: "EMPTY", progress: 0 }
      ]
    },
    readyPlates: {
      burger: 1,
      pizza: 1,
      chicken: 1,
      fries: 1
    }
  });

  // Customer Spots (Max 3 as in screenshot)
  const maxCustomerSlots = abilities.customer >= 1 ? 3 : 2;
  const [customers, setCustomers] = useState([null, null, null]);

  // Helper to generate a customer order
  const generateCustomer = useCallback((slotIdx) => {
    const avatarTypes = ["starfish", "dolphin", "crab"];
    const avatar = avatarTypes[Math.floor(Math.random() * avatarTypes.length)];

    // Select 1-2 items from unlockedFoods
    const orderItems = [];
    const pool = unlockedFoods.length > 0 ? unlockedFoods : ["burger", "cola"];
    const itemCount = Math.random() < 0.65 ? 1 : 2;

    for (let i = 0; i < itemCount; i++) {
      const foodId = pool[Math.floor(Math.random() * pool.length)];
      const count = foodId === "burger" && Math.random() < 0.3 ? 2 : 1;
      orderItems.push({ foodId, count, served: false });
    }

    // Calculate price with decoration buff & marketing buff
    const decorMultiplier =
      abilities.decoration === 1 ? 1.05 : abilities.decoration === 2 ? 1.08 : 1.15;
    const tipMultiplier = 1 + (activeBuff?.tipBonus || 0);

    let rawTotal = 0;
    orderItems.forEach(item => {
      rawTotal += (FOOD_PRICES[item.foodId] || 20) * item.count;
    });

    const totalPrice = Math.round(rawTotal * decorMultiplier * tipMultiplier);
    const extraWait = abilities.customer === 3 ? 5 : 0;
    const maxPatience = 26 + extraWait;

    return {
      id: Date.now() + Math.random() * 1000,
      avatarType: avatar,
      items: orderItems,
      totalPrice,
      patience: maxPatience,
      maxPatience,
      leaving: false,
      satisfied: false,
      slotIdx
    };
  }, [unlockedFoods, abilities.decoration, abilities.customer, activeBuff]);

  // Populate initial customers
  useEffect(() => {
    setCustomers(prev => {
      const updated = [...prev];
      for (let i = 0; i < maxCustomerSlots; i++) {
        if (!updated[i]) {
          updated[i] = generateCustomer(i);
        }
      }
      return updated;
    });
  }, [maxCustomerSlots, generateCustomer]);

  // Game Loop: Round countdown & Patience ticks
  useEffect(() => {
    if (!roundActive) return;

    const roundTimer = setInterval(() => {
      setRoundSeconds(sec => {
        if (sec <= 1) {
          clearInterval(roundTimer);
          setRoundActive(false);
          setShowSummaryModal(true);
          sounds.playCheer();
          return 0;
        }
        return sec - 1;
      });
    }, 1000);

    return () => clearInterval(roundTimer);
  }, [roundActive]);

  // Patience tick loop (every 500ms)
  useEffect(() => {
    if (!roundActive) return;

    const patienceTimer = setInterval(() => {
      setCustomers(currentList =>
        currentList.map(cust => {
          if (!cust || cust.leaving) return cust;

          const nextPatience = cust.patience - 0.5;
          if (nextPatience <= 0) {
            // Customer is impatient and leaves!
            sounds.playError();
            setLostCount(l => l + 1);
            setCombo(0);
            return {
              ...cust,
              patience: 0,
              leaving: true,
              satisfied: false
            };
          }
          return { ...cust, patience: nextPatience };
        })
      );
    }, 500);

    return () => clearInterval(patienceTimer);
  }, [roundActive]);

  // Clean up departed customers and spawn new arrivals
  useEffect(() => {
    if (!roundActive) return;

    const cleanupTimer = setInterval(() => {
      setCustomers(currentList => {
        let changed = false;
        const nextList = [...currentList];

        for (let i = 0; i < maxCustomerSlots; i++) {
          const cust = nextList[i];
          if (cust && cust.leaving) {
            nextList[i] = null; // empty spot
            changed = true;
            // Spawn new customer after 2.2s
            setTimeout(() => {
              setCustomers(prev => {
                const fresh = [...prev];
                if (!fresh[i]) {
                  fresh[i] = generateCustomer(i);
                }
                return fresh;
              });
            }, 2200);
          } else if (!cust) {
            nextList[i] = generateCustomer(i);
            changed = true;
          }
        }
        return changed ? nextList : currentList;
      });
    }, 600);

    return () => clearInterval(cleanupTimer);
  }, [roundActive, maxCustomerSlots, generateCustomer]);

  // Appliance Cooking Timers Loop (every 100ms)
  useEffect(() => {
    if (!roundActive) return;

    const speed = activeBuff?.cookSpeedBonus || 1.0;

    const cookingTimer = setInterval(() => {
      setStationsState(state => {
        let updated = false;
        const nextState = { ...state };

        // 1. Fryer Chicken
        if (nextState.fryer.chickenCooking) {
          const nextProg = nextState.fryer.chickenProgress + 3.8 * speed;
          if (nextProg >= 100) {
            sounds.playDing();
            nextState.fryer.chickenCooking = false;
            nextState.fryer.chickenProgress = 0;
            nextState.readyPlates.chicken = Math.min(2, nextState.readyPlates.chicken + 1);
          } else {
            nextState.fryer.chickenProgress = nextProg;
          }
          updated = true;
        }

        // 2. Fryer Potato Fries
        if (nextState.fryer.friesCooking) {
          const nextProg = nextState.fryer.friesProgress + 4.5 * speed;
          if (nextProg >= 100) {
            sounds.playDing();
            nextState.fryer.friesCooking = false;
            nextState.fryer.friesProgress = 0;
            nextState.readyPlates.fries = Math.min(2, nextState.readyPlates.fries + 1);
          } else {
            nextState.fryer.friesProgress = nextProg;
          }
          updated = true;
        }

        // 3. Pizza Oven
        if (nextState.pizzaOven.baking) {
          const nextProg = nextState.pizzaOven.progress + 3.2 * speed;
          if (nextProg >= 100) {
            sounds.playDing();
            nextState.pizzaOven.baking = false;
            nextState.pizzaOven.progress = 0;
            nextState.readyPlates.pizza = Math.min(2, nextState.readyPlates.pizza + 1);
          } else {
            nextState.pizzaOven.progress = nextProg;
          }
          updated = true;
        }

        // 4. Burger Grill Slots
        const newSlots = nextState.burgerGrill.slots.map(slot => {
          if (slot.status === "COOKING") {
            const nextProg = slot.progress + 4.0 * speed;
            if (nextProg >= 100) {
              sounds.playDing();
              updated = true;
              return { status: "COOKED", progress: 100 };
            }
            updated = true;
            return { ...slot, progress: nextProg };
          }
          return slot;
        });
        nextState.burgerGrill.slots = newSlots;

        return updated ? nextState : state;
      });
    }, 100);

    return () => clearInterval(cookingTimer);
  }, [roundActive, activeBuff]);

  // Handle Cooking Actions
  const handleCookAction = (action, slotIdx = 0) => {
    switch (action) {
      case "POUR_COLA": {
        setStationsState(prev => {
          if (prev.drinks.pouring || prev.drinks.readyCount >= 2) return prev;
          return {
            ...prev,
            drinks: { ...prev.drinks, pouring: true }
          };
        });
        setTimeout(() => {
          setStationsState(prev => ({
            ...prev,
            drinks: { pouring: false, readyCount: Math.min(2, prev.drinks.readyCount + 1) }
          }));
          sounds.playDing();
        }, 1200);
        break;
      }

      case "SWIRL_ICECREAM": {
        setStationsState(prev => {
          if (prev.iceCreams.swirling || prev.iceCreams.readyCount >= 2) return prev;
          return {
            ...prev,
            iceCreams: { ...prev.iceCreams, swirling: true }
          };
        });
        setTimeout(() => {
          setStationsState(prev => ({
            ...prev,
            iceCreams: { swirling: false, readyCount: Math.min(2, prev.iceCreams.readyCount + 1) }
          }));
          sounds.playDing();
        }, 1200);
        break;
      }

      case "FRY_CHICKEN": {
        setStationsState(prev => {
          if (prev.fryer.chickenCooking || prev.readyPlates.chicken >= 2) return prev;
          return {
            ...prev,
            fryer: { ...prev.fryer, chickenCooking: true, chickenProgress: 0 }
          };
        });
        break;
      }

      case "FRY_POTATO": {
        setStationsState(prev => {
          if (prev.fryer.friesCooking || prev.readyPlates.fries >= 2) return prev;
          return {
            ...prev,
            fryer: { ...prev.fryer, friesCooking: true, friesProgress: 0 }
          };
        });
        break;
      }

      case "BAKE_PIZZA": {
        setStationsState(prev => {
          if (prev.pizzaOven.baking || prev.readyPlates.pizza >= 2) return prev;
          return {
            ...prev,
            pizzaOven: { baking: true, progress: 0 }
          };
        });
        break;
      }

      case "PUT_PATTY_ON_GRILL": {
        setStationsState(prev => {
          const slots = [...prev.burgerGrill.slots];
          if (slots[slotIdx].status !== "EMPTY") return prev;
          slots[slotIdx] = { status: "COOKING", progress: 0 };
          return {
            ...prev,
            burgerGrill: { slots }
          };
        });
        break;
      }

      case "ASSEMBLE_BURGER": {
        setStationsState(prev => {
          const slots = [...prev.burgerGrill.slots];
          if (slots[slotIdx].status !== "COOKED" || prev.readyPlates.burger >= 4) return prev;
          slots[slotIdx] = { status: "EMPTY", progress: 0 };
          return {
            ...prev,
            burgerGrill: { slots },
            readyPlates: {
              ...prev.readyPlates,
              burger: Math.min(4, prev.readyPlates.burger + 1)
            }
          };
        });
        break;
      }

      default:
        break;
    }
  };

  // Serve ready food by item type to any waiting customer
  const handleServeReadyFood = (foodId) => {
    // 1. Verify we have stock of this food
    let hasStock = false;
    if (foodId === "cola" && stationsState.drinks.readyCount > 0) hasStock = true;
    else if (foodId === "icecream" && stationsState.iceCreams.readyCount > 0) hasStock = true;
    else if (stationsState.readyPlates[foodId] > 0) hasStock = true;

    if (!hasStock) {
      sounds.playError();
      return;
    }

    // 2. Find first customer waiting for this food
    let targetCustomer = null;
    let targetItemIndex = -1;

    for (let c of customers) {
      if (c && !c.leaving) {
        const itemIdx = c.items.findIndex(it => it.foodId === foodId && !it.served);
        if (itemIdx !== -1) {
          targetCustomer = c;
          targetItemIndex = itemIdx;
          break;
        }
      }
    }

    if (!targetCustomer) {
      sounds.playError();
      return; // No customer currently wants this food
    }

    // 3. Deduct 1 stock from appliance
    setStationsState(prev => {
      const next = { ...prev };
      if (foodId === "cola") {
        next.drinks.readyCount = Math.max(0, next.drinks.readyCount - 1);
      } else if (foodId === "icecream") {
        next.iceCreams.readyCount = Math.max(0, next.iceCreams.readyCount - 1);
      } else {
        next.readyPlates[foodId] = Math.max(0, next.readyPlates[foodId] - 1);
      }
      return next;
    });

    // 4. Mark item as served on customer
    fulfillItemOnCustomer(targetCustomer.id, targetItemIndex);
  };

  // Serve by clicking directly on customer
  const handleServeCustomer = (customer) => {
    if (!customer || customer.leaving) return;

    // Find any unserved item that we have ready in stock
    const unservedIdx = customer.items.findIndex(it => {
      if (it.served) return false;
      if (it.foodId === "cola") return stationsState.drinks.readyCount > 0;
      if (it.foodId === "icecream") return stationsState.iceCreams.readyCount > 0;
      return stationsState.readyPlates[it.foodId] > 0;
    });

    if (unservedIdx === -1) {
      sounds.playError();
      return; // None of their needed food is ready yet!
    }

    const item = customer.items[unservedIdx];
    handleServeReadyFood(item.foodId);
  };

  // Fulfill item logic & celebrate
  const fulfillItemOnCustomer = (customerId, itemIdx) => {
    sounds.playClick();

    setCustomers(prev =>
      prev.map(c => {
        if (!c || c.id !== customerId) return c;

        const updatedItems = c.items.map((it, idx) =>
          idx === itemIdx ? { ...it, served: true } : it
        );

        const allServed = updatedItems.every(it => it.served);

        if (allServed) {
          // FULFILLED!
          sounds.playCoin();
          sounds.playCheer();

          setServedCount(cnt => cnt + 1);
          setCombo(cb => {
            const nextCb = cb + 1;
            setMaxCombo(m => Math.max(m, nextCb));
            return nextCb;
          });
          setCoins(val => val + c.totalPrice);
          setRoundEarnings(earn => earn + c.totalPrice);
          setScore(sc => sc + c.totalPrice + combo * 10);

          return {
            ...c,
            items: updatedItems,
            leaving: true,
            satisfied: true
          };
        }

        return { ...c, items: updatedItems };
      })
    );
  };

  // Restart Round / Play Again
  const handlePlayAgain = () => {
    setRoundSeconds(getRoundDuration());
    setRoundActive(true);
    setRoundEarnings(0);
    setCombo(0);
    setServedCount(0);
    setLostCount(0);
    setScore(0);
    setShowSummaryModal(false);
    setCustomers([null, null, null]);
  };

  // Unlocks & Upgrades Handlers
  const handleUnlockFood = (foodId, cost) => {
    if (coins < cost) return;
    setCoins(c => c - cost);
    setUnlockedFoods(list => [...list, foodId]);
  };

  const handleUpgradeAbility = (abilityId, cost) => {
    if (coins < cost) return;
    setCoins(c => c - cost);
    setAbilities(prev => ({
      ...prev,
      [abilityId]: (prev[abilityId] || 1) + 1
    }));
  };

  const handleRefreshBuff = () => {
    const nextIdx = (MARKETING_BUFFS.indexOf(activeBuff) + 1) % MARKETING_BUFFS.length;
    setActiveBuff(MARKETING_BUFFS[nextIdx]);
  };

  const timerPct = Math.max(0, Math.min(100, (roundSeconds / getRoundDuration()) * 100));

  return (
    <div className="restaurant-arcade-wrapper">
      {/* ========================================================
          TOP NAVIGATION BAR (MATCHING IMAGE 4)
          ======================================================== */}
      <header className="arcade-top-bar">
        {/* Left: Back / Menu Button */}
        <div className="top-bar-left">
          <button
            className="icon-circle-btn back-btn"
            onClick={() => {
              sounds.playClick();
              setShowUpgradeModal(true);
            }}
            title="Open Upgrades & Restaurant Menu"
          >
            <span>←</span>
          </button>

          {onToggle3DMode && (
            <button
              className="mode-toggle-pill"
              onClick={onToggle3DMode}
              title="Switch to 3D Walkaround Kitchen Mode"
            >
              🎮 3D MODE
            </button>
          )}
        </div>

        {/* Center: Clock & Round Countdown Bar (Image 4) */}
        <div className="top-bar-center">
          <div className="round-timer-pill">
            <div className="timer-clock-badge">
              <ClockIcon size={28} />
            </div>
            <div className="timer-track-bar">
              <div
                className="timer-fill-bar"
                style={{
                  width: `${timerPct}%`,
                  backgroundColor: timerPct > 30 ? "#2ed573" : "#ff4757"
                }}
              />
              <span className="timer-seconds-text">{roundSeconds}s</span>
            </div>
          </div>
        </div>

        {/* Right: Currency, Upgrades, Guide, Sound */}
        <div className="top-bar-right">
          {combo > 1 && (
            <div className="combo-counter-badge bounce-anim">
              <FireComboIcon size={18} />
              <span>x{combo}</span>
            </div>
          )}

          <div
            className="food-coin-counter"
            onClick={() => setShowUpgradeModal(true)}
            title="Food Coins — click to upgrade"
          >
            <CoinIcon size={22} />
            <b>{coins}</b>
          </div>

          <button
            className="icon-circle-btn upgrade-shop-btn"
            onClick={() => {
              sounds.playClick();
              setShowUpgradeModal(true);
            }}
            title="Restaurant Upgrades & Recipe Unlocks"
          >
            <span>🛒</span>
          </button>

          <button
            className="icon-circle-btn info-btn"
            onClick={() => {
              sounds.playClick();
              setShowGuideModal(true);
            }}
            title="Kitchen Recipe Guide"
          >
            <span>ℹ</span>
          </button>

          <button
            className="icon-circle-btn sound-btn"
            onClick={() => {
              const muted = sounds.toggleMute();
              setIsMuted(muted);
            }}
            title={isMuted ? "Unmute Sound" : "Mute Sound"}
          >
            <span>{isMuted ? "🔇" : "🔊"}</span>
          </button>
        </div>
      </header>

      {/* ========================================================
          MAIN RESTAURANT STAGE
          ======================================================== */}
      <main className="arcade-stage-view">
        {/* UNDERSEA DINER SCENERY & CUSTOMER COUNTER */}
        <div className="marine-restaurant-backdrop">
          {/* Animated Marine Bubbles & Ambient Window */}
          <div className="undersea-window-view">
            <div className="floating-bubble bubble-1" />
            <div className="floating-bubble bubble-2" />
            <div className="floating-bubble bubble-3" />
            <div className="floating-bubble bubble-4" />
            <div className="aquarium-reef" />
          </div>

          {/* Customer Counter with 3 Spots (Image 4) */}
          <CustomerQueue
            customers={customers}
            onServeCustomer={handleServeCustomer}
          />
        </div>

        {/* COOKING STATIONS COUNTERTOP (IMAGE 4 LOWER HALF) */}
        <KitchenCounter
          stationsState={stationsState}
          onCookAction={handleCookAction}
          onServeReadyFood={handleServeReadyFood}
          roundEarnings={roundEarnings}
        />
      </main>

      {/* ========================================================
          MODALS & OVERLAYS (IMAGES 1, 2, 3)
          ======================================================== */}
      <UpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        coins={coins}
        unlockedFoods={unlockedFoods}
        onUnlockFood={handleUnlockFood}
        abilities={abilities}
        onUpgradeAbility={handleUpgradeAbility}
        activeBuff={activeBuff}
        onRefreshBuff={handleRefreshBuff}
      />

      <RoundSummaryModal
        isOpen={showSummaryModal}
        stats={{
          score,
          earnings: roundEarnings,
          servedCount,
          lostCount,
          maxCombo
        }}
        onPlayAgain={handlePlayAgain}
        onOpenUpgrades={() => {
          setShowSummaryModal(false);
          setShowUpgradeModal(true);
        }}
      />

      <RecipeGuideModal
        isOpen={showGuideModal}
        onClose={() => setShowGuideModal(false)}
      />
    </div>
  );
}
