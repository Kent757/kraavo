import React from "react";
import {
  BurgerIcon,
  PizzaIcon,
  FriedChickenIcon,
  FriesIcon,
  ColaIcon,
  IceCreamIcon
} from "./GameIcons";
import { sounds } from "./SoundEffects";

export function RecipeGuideModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const recipes = [
    {
      name: "Burger",
      icon: <BurgerIcon size={44} />,
      steps: "1. Tap raw patty crate to sizzle on grill → 2. Tap cooked patty to assemble with buns, lettuce & tomatoes → 3. Tap customer to serve."
    },
    {
      name: "Pizza",
      icon: <PizzaIcon size={44} />,
      steps: "1. Tap 'Prep & Bake' to slide dough + toppings into stone oven → 2. Wait for oven to ding → 3. Tap ready pizza to serve."
    },
    {
      name: "Fried Chicken",
      icon: <FriedChickenIcon size={44} />,
      steps: "1. Tap raw chicken drumstick to drop into hot oil fryer → 2. Wait until crispy golden → 3. Tap ready chicken to serve."
    },
    {
      name: "French Fries",
      icon: <FriesIcon size={44} />,
      steps: "1. Tap raw potato basket to drop into fryer vat 2 → 2. Wait until crispy → 3. Tap ready fries to serve."
    },
    {
      name: "Cola Drink",
      icon: <ColaIcon size={44} />,
      steps: "1. Tap Cola dispenser lever to pour iced soda → 2. Tap filled cup to serve to waiting customer."
    },
    {
      name: "Ice Cream",
      icon: <IceCreamIcon size={44} />,
      steps: "1. Tap Soft-serve machine to swirl ice cream cone with rainbow sprinkles → 2. Tap ready cone to serve."
    }
  ];

  return (
    <div className="upgrade-modal-backdrop" onClick={onClose}>
      <div className="recipe-guide-modal" onClick={e => e.stopPropagation()}>
        <div className="guide-header">
          <h2>📖 CHEF'S KITCHEN GUIDE</h2>
          <button
            className="modal-close-x"
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
          >
            ✕
          </button>
        </div>

        <div className="guide-content-list">
          {recipes.map((rec, idx) => (
            <div key={idx} className="guide-card">
              <div className="guide-icon-col">{rec.icon}</div>
              <div className="guide-text-col">
                <h4>{rec.name}</h4>
                <p>{rec.steps}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="guide-tip-footer">
          <span>💡 <strong>PRO TIP:</strong> Keep food ready on the plates and trays before customers arrive to maximize your combo streak!</span>
        </div>
      </div>
    </div>
  );
}
