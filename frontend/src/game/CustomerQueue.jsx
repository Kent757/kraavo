import React from "react";
import {
  BurgerIcon,
  PizzaIcon,
  FriedChickenIcon,
  FriesIcon,
  ColaIcon,
  IceCreamIcon,
  StarfishCustomerIcon,
  DolphinCustomerIcon,
  CrabCustomerIcon,
  CoinIcon
} from "./GameIcons";

export function CustomerQueue({
  customers,
  onServeCustomer
}) {
  const getFoodIcon = (foodId, size = 36) => {
    switch (foodId) {
      case "burger":
        return <BurgerIcon size={size} />;
      case "pizza":
        return <PizzaIcon size={size} />;
      case "chicken":
        return <FriedChickenIcon size={size} />;
      case "fries":
        return <FriesIcon size={size} />;
      case "cola":
        return <ColaIcon size={size} />;
      case "icecream":
        return <IceCreamIcon size={size} />;
      default:
        return <span>🍽️</span>;
    }
  };

  const getCustomerAvatar = (type, mood, size = 80) => {
    switch (type) {
      case "starfish":
        return <StarfishCustomerIcon size={size} mood={mood} />;
      case "dolphin":
        return <DolphinCustomerIcon size={size} mood={mood} />;
      case "crab":
      default:
        return <CrabCustomerIcon size={size} mood={mood} />;
    }
  };

  return (
    <div className="customer-counter-stage">
      {customers.map((cust, slotIdx) => {
        if (!cust) {
          return (
            <div key={slotIdx} className="customer-spot empty-spot">
              <div className="waiting-placeholder">
                <span className="door-pulse">🚪 Waiting for customer...</span>
              </div>
            </div>
          );
        }

        const patiencePct = Math.max(0, Math.min(100, (cust.patience / cust.maxPatience) * 100));
        const patienceColor =
          patiencePct > 50
            ? "#2ecc71"
            : patiencePct > 25
            ? "#f39c12"
            : "#e74c3c";
        const isUrgent = patiencePct <= 25;
        const mood = cust.leaving
          ? cust.satisfied
            ? "happy"
            : "impatient"
          : isUrgent
          ? "impatient"
          : "happy";

        return (
          <div
            key={cust.id}
            className={`customer-spot active-spot ${cust.leaving ? (cust.satisfied ? "customer-leaving-happy" : "customer-leaving-angry") : "customer-enter"}`}
            onClick={() => onServeCustomer(cust)}
          >
            {/* SPEECH BUBBLE / ORDER CARD */}
            <div className={`order-bubble ${isUrgent ? "urgent-shake" : ""}`}>
              {/* Patience Meter (Vertical Bar) */}
              <div className="patience-track">
                <div
                  className="patience-fill"
                  style={{
                    height: `${patiencePct}%`,
                    backgroundColor: patienceColor
                  }}
                />
              </div>

              {/* Order Items */}
              <div className="order-content">
                <div className="order-items-list">
                  {cust.items.map((item, idx) => (
                    <div
                      key={idx}
                      className={`order-item-chip ${item.served ? "item-served" : "item-pending"}`}
                    >
                      <div className="order-icon-wrapper">
                        {getFoodIcon(item.foodId, 34)}
                        {item.count > 1 && (
                          <span className="order-count-badge">x{item.count}</span>
                        )}
                      </div>
                      {item.served && <span className="item-check">✓</span>}
                    </div>
                  ))}
                </div>

                {/* Coin Bounty Preview */}
                <div className="order-bounty">
                  <CoinIcon size={18} />
                  <span className="bounty-price">{cust.totalPrice}</span>
                </div>
              </div>
            </div>

            {/* CUSTOMER CHARACTER */}
            <div className={`customer-avatar-wrap ${cust.satisfied ? "bounce-anim" : ""}`}>
              {getCustomerAvatar(cust.avatarType, mood, 82)}
              {cust.leaving && cust.satisfied && (
                <div className="coin-fly-text">+{cust.totalPrice} 🪙</div>
              )}
              {cust.leaving && !cust.satisfied && (
                <div className="angry-smoke-bubble">💢</div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
