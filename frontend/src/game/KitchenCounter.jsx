import React from "react";
import {
  BurgerIcon,
  PizzaIcon,
  FriedChickenIcon,
  FriesIcon,
  ColaIcon,
  IceCreamIcon,
  RawPattyIcon,
  RawChickenIcon,
  RawPotatoIcon,
  PizzaDoughIcon,
  DrinkMachineIcon,
  IceCreamMachineIcon,
  PizzaOvenIcon
} from "./GameIcons";
import { sounds } from "./SoundEffects";

export function KitchenCounter({
  stationsState,
  onCookAction,
  onServeReadyFood,
  roundEarnings
}) {
  const {
    drinks,
    iceCreams,
    fryer,
    pizzaOven,
    burgerGrill,
    readyPlates
  } = stationsState;

  return (
    <div className="kitchen-counter-main">
      {/* =========================================
          SECTION 1: BEVERAGES & ICE CREAM (LEFT)
          ========================================= */}
      <div className="station-column col-beverages">
        {/* TOP: COLA DISPENSER */}
        <div className="appliance-card drink-station">
          <div className="appliance-header">
            <span className="station-label">🥤 COLA TAP</span>
          </div>
          <div className="drink-dispenser-body">
            <button
              className="action-tap-btn dispenser-lever"
              onClick={() => {
                sounds.playPour();
                onCookAction("POUR_COLA");
              }}
              disabled={drinks.pouring || drinks.readyCount >= 2}
              title="Click to pour Cola"
            >
              <DrinkMachineIcon size={58} />
              {drinks.pouring && <div className="pouring-stream" />}
            </button>

            {/* Ready Cola Holding Trays */}
            <div className="ready-slot-group">
              {[0, 1].map(slotIdx => {
                const hasCola = slotIdx < drinks.readyCount;
                return (
                  <div
                    key={slotIdx}
                    className={`food-plate-slot ${hasCola ? "has-food glow-serve" : "empty-slot"}`}
                    onClick={() => hasCola && onServeReadyFood("cola")}
                    title={hasCola ? "Click to serve Cola" : "Empty tray"}
                  >
                    {hasCola ? (
                      <ColaIcon size={38} className="plate-food-icon" />
                    ) : (
                      <div className="plate-ring" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* BOTTOM: SOFT-SERVE ICE CREAM */}
        <div className="appliance-card icecream-station">
          <div className="appliance-header">
            <span className="station-label">🍦 SOFT SERVE</span>
          </div>
          <div className="icecream-body">
            <button
              className="action-tap-btn dispenser-lever"
              onClick={() => {
                sounds.playPour();
                onCookAction("SWIRL_ICECREAM");
              }}
              disabled={iceCreams.swirling || iceCreams.readyCount >= 2}
              title="Click to swirl Ice Cream"
            >
              <IceCreamMachineIcon size={54} />
              {iceCreams.swirling && <div className="swirl-sparkle">✨</div>}
            </button>

            {/* Ready Cones Holding Trays */}
            <div className="ready-slot-group">
              {[0, 1].map(slotIdx => {
                const hasIceCream = slotIdx < iceCreams.readyCount;
                return (
                  <div
                    key={slotIdx}
                    className={`food-plate-slot ${hasIceCream ? "has-food glow-serve" : "empty-slot"}`}
                    onClick={() => hasIceCream && onServeReadyFood("icecream")}
                    title={hasIceCream ? "Click to serve Ice Cream" : "Empty tray"}
                  >
                    {hasIceCream ? (
                      <IceCreamIcon size={38} className="plate-food-icon" />
                    ) : (
                      <div className="plate-ring" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* =========================================
          SECTION 2: DEEP FRYER (CENTER-LEFT)
          ========================================= */}
      <div className="station-column col-fryer">
        <div className="appliance-card fryer-station">
          <div className="appliance-header">
            <span className="station-label">🍗 DEEP FRYER</span>
          </div>

          {/* Top Ready Serving Trays */}
          <div className="fryer-ready-shelf">
            {/* Ready Fried Chicken */}
            <div
              className={`food-plate-slot fryer-plate ${readyPlates.chicken > 0 ? "has-food glow-serve" : ""}`}
              onClick={() => readyPlates.chicken > 0 && onServeReadyFood("chicken")}
              title={readyPlates.chicken > 0 ? "Serve Fried Chicken" : "No Fried Chicken ready"}
            >
              {readyPlates.chicken > 0 ? (
                <>
                  <FriedChickenIcon size={38} />
                  <span className="plate-badge">{readyPlates.chicken}</span>
                </>
              ) : (
                <span className="tray-label">CHICKEN</span>
              )}
            </div>

            {/* Ready French Fries */}
            <div
              className={`food-plate-slot fryer-plate ${readyPlates.fries > 0 ? "has-food glow-serve" : ""}`}
              onClick={() => readyPlates.fries > 0 && onServeReadyFood("fries")}
              title={readyPlates.fries > 0 ? "Serve French Fries" : "No Fries ready"}
            >
              {readyPlates.fries > 0 ? (
                <>
                  <FriesIcon size={38} />
                  <span className="plate-badge">{readyPlates.fries}</span>
                </>
              ) : (
                <span className="tray-label">FRIES</span>
              )}
            </div>
          </div>

          {/* Fryer Vat with Bubbling Oil */}
          <div className="fryer-tank-display">
            {/* Basket 1: Chicken */}
            <div className={`fryer-vat ${fryer.chickenCooking ? "bubbling-oil" : ""}`}>
              {fryer.chickenCooking ? (
                <div className="cooking-indicator">
                  <div className="fryer-bubbles" />
                  <div className="mini-timer-bar">
                    <div
                      className="mini-timer-fill"
                      style={{ width: `${fryer.chickenProgress}%` }}
                    />
                  </div>
                  <FriedChickenIcon size={26} />
                </div>
              ) : (
                <span className="vat-idle">VAT 1</span>
              )}
            </div>

            {/* Basket 2: Fries */}
            <div className={`fryer-vat ${fryer.friesCooking ? "bubbling-oil" : ""}`}>
              {fryer.friesCooking ? (
                <div className="cooking-indicator">
                  <div className="fryer-bubbles" />
                  <div className="mini-timer-bar">
                    <div
                      className="mini-timer-fill"
                      style={{ width: `${fryer.friesProgress}%` }}
                    />
                  </div>
                  <FriesIcon size={26} />
                </div>
              ) : (
                <span className="vat-idle">VAT 2</span>
              )}
            </div>
          </div>

          {/* Raw Ingredients Baskets (Bottom) */}
          <div className="raw-ingredients-row">
            <button
              className="raw-crate-btn"
              onClick={() => {
                sounds.playFryer();
                onCookAction("FRY_CHICKEN");
              }}
              disabled={fryer.chickenCooking || readyPlates.chicken >= 2}
              title="Click raw chicken to fry"
            >
              <RawChickenIcon size={32} />
              <small>FRY CHICKEN</small>
            </button>

            <button
              className="raw-crate-btn"
              onClick={() => {
                sounds.playFryer();
                onCookAction("FRY_POTATO");
              }}
              disabled={fryer.friesCooking || readyPlates.fries >= 2}
              title="Click raw cut potatoes to fry"
            >
              <RawPotatoIcon size={32} />
              <small>FRY POTATO</small>
            </button>
          </div>
        </div>
      </div>

      {/* =========================================
          SECTION 3: PIZZA PREP & STONE OVEN (CENTER)
          ========================================= */}
      <div className="station-column col-pizza">
        <div className="appliance-card pizza-station">
          <div className="appliance-header">
            <span className="station-label">🍕 PIZZA OVEN</span>
          </div>

          {/* Ready Pizzas on Serving Board */}
          <div className="pizza-ready-shelf">
            {[0, 1].map(slotIdx => {
              const hasPizza = slotIdx < readyPlates.pizza;
              return (
                <div
                  key={slotIdx}
                  className={`food-plate-slot pizza-board ${hasPizza ? "has-food glow-serve" : "empty-board"}`}
                  onClick={() => hasPizza && onServeReadyFood("pizza")}
                  title={hasPizza ? "Click to serve Pizza" : "Empty Pizza Board"}
                >
                  {hasPizza ? (
                    <PizzaIcon size={42} />
                  ) : (
                    <span className="tray-label">PIZZA BOARD</span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Glowing Stone Oven */}
          <div className={`stone-oven-display ${pizzaOven.baking ? "oven-blazing" : ""}`}>
            <PizzaOvenIcon size={76} />
            {pizzaOven.baking && (
              <div className="oven-bake-overlay">
                <div className="oven-glow-heat" />
                <div className="mini-timer-bar">
                  <div
                    className="mini-timer-fill"
                    style={{ width: `${pizzaOven.progress}%` }}
                  />
                </div>
                <span className="oven-timer-text">BAKING...</span>
              </div>
            )}
          </div>

          {/* Raw Dough & Toppings Prep Board (Bottom) */}
          <div className="pizza-prep-row">
            <button
              className="action-prep-btn"
              onClick={() => {
                sounds.playSizzle();
                onCookAction("BAKE_PIZZA");
              }}
              disabled={pizzaOven.baking || readyPlates.pizza >= 2}
              title="Prepare dough & bake pizza in oven"
            >
              <PizzaDoughIcon size={34} />
              <div>
                <b>PREP & BAKE</b>
                <small>DOUGH + TOPPINGS</small>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* =========================================
          SECTION 4: BURGER GRILL & ASSEMBLE (RIGHT)
          ========================================= */}
      <div className="station-column col-burger">
        <div className="appliance-card burger-station">
          <div className="appliance-header">
            <span className="station-label">🍔 BURGER GRILL</span>
          </div>

          {/* Assembled Ready Burgers Serving Shelf (Top) */}
          <div className="burger-ready-shelf">
            {[0, 1, 2, 3].map(slotIdx => {
              const hasBurger = slotIdx < readyPlates.burger;
              return (
                <div
                  key={slotIdx}
                  className={`food-plate-slot burger-plate ${hasBurger ? "has-food glow-serve" : "empty-plate"}`}
                  onClick={() => hasBurger && onServeReadyFood("burger")}
                  title={hasBurger ? "Click to serve Burger" : "Empty Burger Plate"}
                >
                  {hasBurger ? (
                    <BurgerIcon size={38} />
                  ) : (
                    <div className="plate-ring mini-ring" />
                  )}
                </div>
              );
            })}
          </div>

          {/* 4-Slot Sizzling Grill */}
          <div className="burger-grill-grid">
            {burgerGrill.slots.map((slot, slotIdx) => (
              <div
                key={slotIdx}
                className={`grill-slot ${slot.status === "EMPTY" ? "grill-empty" : slot.status === "COOKING" ? "grill-cooking" : "grill-cooked"}`}
                onClick={() => {
                  if (slot.status === "EMPTY") {
                    sounds.playSizzle();
                    onCookAction("PUT_PATTY_ON_GRILL", slotIdx);
                  } else if (slot.status === "COOKED") {
                    sounds.playClick();
                    onCookAction("ASSEMBLE_BURGER", slotIdx);
                  }
                }}
                title={
                  slot.status === "EMPTY"
                    ? "Put patty on grill"
                    : slot.status === "COOKING"
                    ? "Cooking patty..."
                    : "Patty ready! Click to assemble into burger"
                }
              >
                {slot.status === "EMPTY" && <span className="slot-hint">+ PATTY</span>}
                {slot.status === "COOKING" && (
                  <div className="patty-sizzle-wrap">
                    <div className="sizzle-smoke" />
                    <RawPattyIcon size={28} />
                    <div className="mini-timer-bar">
                      <div
                        className="mini-timer-fill"
                        style={{ width: `${slot.progress}%` }}
                      />
                    </div>
                  </div>
                )}
                {slot.status === "COOKED" && (
                  <div className="patty-ready-wrap">
                    <span className="cooked-patty-disc">🥩</span>
                    <span className="assemble-hint">TAP TO ASSEMBLE</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Raw Patties Tray (Bottom) */}
          <div className="raw-patty-crate">
            <button
              className="crate-action-btn"
              onClick={() => {
                // Find first empty grill slot
                const emptySlot = burgerGrill.slots.findIndex(s => s.status === "EMPTY");
                if (emptySlot !== -1) {
                  sounds.playSizzle();
                  onCookAction("PUT_PATTY_ON_GRILL", emptySlot);
                }
              }}
              disabled={!burgerGrill.slots.some(s => s.status === "EMPTY")}
              title="Click to drop raw patty onto grill"
            >
              <RawPattyIcon size={34} />
              <div>
                <b>BEEF PATTIES</b>
                <small>ADD TO GRILL</small>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* =========================================
          SECTION 5: TIP JAR & REGISTER (FAR RIGHT)
          ========================================= */}
      <div className="station-column col-register">
        <div className="appliance-card register-station" onClick={() => sounds.playCoin()}>
          <div className="station-label">💵 CASH REGISTER</div>
          <div className="register-mascot">
            <div className="octo-tip-avatar">🐙</div>
            <div className="coin-stack-art">🪙🪙🪙</div>
          </div>
          <div className="register-counter-box">
            <small>SHIFT INCOME</small>
            <div className="register-total">₱{roundEarnings}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
