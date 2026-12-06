import React from "react";

// ==========================================
// FOOD ICONS
// ==========================================

export function BurgerIcon({ size = 48, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} style={{ display: "inline-block", verticalAlign: "middle" }}>
      <defs>
        <linearGradient id="bunTop" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f8b056" />
          <stop offset="100%" stopColor="#d9751e" />
        </linearGradient>
        <linearGradient id="bunBottom" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f59c38" />
          <stop offset="100%" stopColor="#c56110" />
        </linearGradient>
        <linearGradient id="pattyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6e371b" />
          <stop offset="100%" stopColor="#411e0e" />
        </linearGradient>
        <filter id="burgerShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="1.5" floodColor="#00000035" />
        </filter>
      </defs>
      <g filter="url(#burgerShadow)">
        {/* Bottom Bun */}
        <path d="M10 50 C 10 57, 54 57, 54 50 L 54 47 L 10 47 Z" fill="url(#bunBottom)" stroke="#8e3d04" strokeWidth="1.5" />
        {/* Beef Patty */}
        <rect x="8" y="38" width="48" height="8" rx="4" fill="url(#pattyGrad)" stroke="#2c1207" strokeWidth="1.5" />
        {/* Grill marks */}
        <line x1="16" y1="40" x2="22" y2="44" stroke="#220a02" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="28" y1="40" x2="34" y2="44" stroke="#220a02" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="40" y1="40" x2="46" y2="44" stroke="#220a02" strokeWidth="1.5" strokeLinecap="round" />
        {/* Melted Cheese */}
        <path d="M9 38 L 18 38 L 22 45 L 28 38 L 44 38 L 49 44 L 55 38 Z" fill="#ffc83b" stroke="#d49204" strokeWidth="1" />
        {/* Tomato */}
        <rect x="11" y="32" width="42" height="6" rx="3" fill="#e73827" stroke="#aa1b0d" strokeWidth="1" />
        <ellipse cx="22" cy="35" rx="3" ry="1.5" fill="#f87163" />
        <ellipse cx="40" cy="35" rx="3" ry="1.5" fill="#f87163" />
        {/* Wavy Lettuce */}
        <path d="M7 32 C 10 27, 14 34, 18 29 C 22 34, 26 27, 31 31 C 36 27, 41 33, 46 28 C 51 33, 55 28, 57 32 Z" fill="#48bb37" stroke="#2b7a1e" strokeWidth="1" />
        {/* Top Bun */}
        <path d="M8 28 C 8 10, 56 10, 56 28 Z" fill="url(#bunTop)" stroke="#8e3d04" strokeWidth="1.5" />
        {/* Bun Highlight */}
        <path d="M16 19 C 22 13, 38 12, 48 18" stroke="#ffe3a8" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
        {/* Sesame Seeds */}
        <ellipse cx="20" cy="18" rx="1.5" ry="0.8" fill="#fff5dc" transform="rotate(-15 20 18)" />
        <ellipse cx="32" cy="15" rx="1.5" ry="0.8" fill="#fff5dc" />
        <ellipse cx="44" cy="19" rx="1.5" ry="0.8" fill="#fff5dc" transform="rotate(20 44 19)" />
        <ellipse cx="27" cy="22" rx="1.5" ry="0.8" fill="#fff5dc" transform="rotate(10 27 22)" />
        <ellipse cx="38" cy="22" rx="1.5" ry="0.8" fill="#fff5dc" transform="rotate(-10 38 22)" />
      </g>
    </svg>
  );
}

export function PizzaIcon({ size = 48, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} style={{ display: "inline-block", verticalAlign: "middle" }}>
      <defs>
        <radialGradient id="pizzaCrust" cx="50%" cy="50%" r="50%">
          <stop offset="78%" stopColor="#f39c12" />
          <stop offset="92%" stopColor="#d35400" />
          <stop offset="100%" stopColor="#963b05" />
        </radialGradient>
        <radialGradient id="pizzaCheese" cx="45%" cy="45%" r="48%">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="65%" stopColor="#ffd152" />
          <stop offset="100%" stopColor="#f18910" />
        </radialGradient>
      </defs>
      {/* Pizza Base */}
      <circle cx="32" cy="32" r="27" fill="url(#pizzaCrust)" stroke="#7e3204" strokeWidth="1.5" />
      {/* Sauce and Cheese */}
      <circle cx="32" cy="32" r="21" fill="url(#pizzaCheese)" stroke="#d96a06" strokeWidth="1" />
      {/* Slices cut lines */}
      <line x1="32" y1="11" x2="32" y2="53" stroke="#e0840b" strokeWidth="0.8" strokeDasharray="2,2" />
      <line x1="11" y1="32" x2="53" y2="32" stroke="#e0840b" strokeWidth="0.8" strokeDasharray="2,2" />
      <line x1="17" y1="17" x2="47" y2="47" stroke="#e0840b" strokeWidth="0.8" strokeDasharray="2,2" />
      <line x1="17" y1="47" x2="47" y2="17" stroke="#e0840b" strokeWidth="0.8" strokeDasharray="2,2" />
      {/* Pepperoni Slices */}
      {[
        [24, 22], [39, 21], [33, 33], [22, 38], [41, 38], [32, 21]
      ].map(([px, py], i) => (
        <g key={i}>
          <circle cx={px} cy={py} r="4.5" fill="#c0392b" stroke="#78180e" strokeWidth="0.8" />
          <circle cx={px - 1} cy={py - 1} r="3.2" fill="#d94b3a" />
          <circle cx={px + 1} cy={py - 1} r="0.8" fill="#f8c9b9" opacity="0.8" />
          <circle cx={px - 1.5} cy={py + 1.2} r="0.7" fill="#f8c9b9" opacity="0.8" />
        </g>
      ))}
      {/* Onion slivers */}
      <path d="M 28 26 A 4 4 0 0 1 35 25" stroke="#9b59b6" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M 26 44 A 4 4 0 0 1 33 45" stroke="#9b59b6" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M 37 31 A 4 4 0 0 1 43 35" stroke="#9b59b6" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Basil herbs */}
      <ellipse cx="28" cy="33" rx="1.5" ry="0.8" fill="#27ae60" transform="rotate(35 28 33)" />
      <ellipse cx="38" cy="27" rx="1.5" ry="0.8" fill="#27ae60" transform="rotate(-40 38 27)" />
      <ellipse cx="32" cy="42" rx="1.5" ry="0.8" fill="#27ae60" transform="rotate(15 32 42)" />
    </svg>
  );
}

export function FriedChickenIcon({ size = 48, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} style={{ display: "inline-block", verticalAlign: "middle" }}>
      <defs>
        <radialGradient id="chickenCrisp" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffb957" />
          <stop offset="60%" stopColor="#e27c1a" />
          <stop offset="100%" stopColor="#9a4304" />
        </radialGradient>
      </defs>
      {/* Bone */}
      <g transform="rotate(25 45 45)">
        <path d="M40 38 L 52 48" stroke="#eae4dc" strokeWidth="6" strokeLinecap="round" />
        <circle cx="53" cy="46" r="3.5" fill="#fbf8f4" stroke="#c9beb1" strokeWidth="1" />
        <circle cx="56" cy="51" r="3.5" fill="#fbf8f4" stroke="#c9beb1" strokeWidth="1" />
      </g>
      {/* Chicken Drumstick Meat */}
      <ellipse cx="27" cy="28" rx="19" ry="16" fill="url(#chickenCrisp)" stroke="#742b00" strokeWidth="1.5" transform="rotate(-25 27 28)" />
      {/* Crispy Texture Dots / Flakes */}
      <circle cx="21" cy="23" r="1.5" fill="#ffe09c" />
      <circle cx="27" cy="18" r="1.8" fill="#ffe09c" />
      <circle cx="34" cy="25" r="1.4" fill="#ffd27a" />
      <circle cx="20" cy="33" r="1.6" fill="#ffe09c" />
      <circle cx="30" cy="34" r="1.5" fill="#ffd27a" />
      <circle cx="16" cy="27" r="1.2" fill="#ffd27a" />
      {/* Crunch crumbles */}
      <path d="M 23 15 Q 26 12 29 16" stroke="#b45104" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M 14 22 Q 13 26 16 29" stroke="#b45104" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function FriesIcon({ size = 48, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} style={{ display: "inline-block", verticalAlign: "middle" }}>
      <defs>
        <linearGradient id="fryBox" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e74c3c" />
          <stop offset="100%" stopColor="#b02113" />
        </linearGradient>
        <linearGradient id="fryGold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffec8b" />
          <stop offset="100%" stopColor="#f39c12" />
        </linearGradient>
      </defs>
      {/* Fries sticks sticking out */}
      <g stroke="#ba7504" strokeWidth="1">
        <rect x="20" y="8" width="5" height="28" rx="2" fill="url(#fryGold)" transform="rotate(-12 22 22)" />
        <rect x="26" y="6" width="5" height="30" rx="2" fill="url(#fryGold)" transform="rotate(-4 28 21)" />
        <rect x="33" y="7" width="5" height="29" rx="2" fill="url(#fryGold)" transform="rotate(5 35 21)" />
        <rect x="39" y="10" width="5" height="26" rx="2" fill="url(#fryGold)" transform="rotate(14 41 23)" />
        <rect x="15" y="14" width="5" height="22" rx="2" fill="url(#fryGold)" transform="rotate(-22 17 25)" />
        <rect x="44" y="15" width="5" height="21" rx="2" fill="url(#fryGold)" transform="rotate(22 46 25)" />
        <rect x="29" y="10" width="5" height="26" rx="2" fill="url(#fryGold)" />
      </g>
      {/* Fry Box Carton */}
      <path d="M14 30 L 19 58 L 45 58 L 50 30 C 42 34, 22 34, 14 30 Z" fill="url(#fryBox)" stroke="#82140a" strokeWidth="1.5" />
      {/* Kraavo Emblem / Star on Box */}
      <ellipse cx="32" cy="44" rx="8" ry="7" fill="#ffffff" opacity="0.9" />
      <text x="32" y="47" textAnchor="middle" fontSize="9" fontWeight="900" fill="#e74c3c">K</text>
    </svg>
  );
}

export function ColaIcon({ size = 48, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} style={{ display: "inline-block", verticalAlign: "middle" }}>
      <defs>
        <linearGradient id="cupGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e74c3c" />
          <stop offset="100%" stopColor="#962013" />
        </linearGradient>
      </defs>
      {/* Straw */}
      <path d="M34 26 L 40 5 L 49 10" stroke="#f1c40f" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M40 7 L 43 8.5" stroke="#e74c3c" strokeWidth="3.5" strokeLinecap="round" />
      {/* Cup Lid */}
      <ellipse cx="32" cy="26" rx="18" ry="4" fill="#ecf0f1" stroke="#bdc3c7" strokeWidth="1.2" />
      <ellipse cx="32" cy="24" rx="14" ry="2.5" fill="#ffffff" />
      {/* Cup Body */}
      <path d="M16 26 L 21 57 L 43 57 L 48 26 Z" fill="url(#cupGrad)" stroke="#74160c" strokeWidth="1.5" />
      {/* Wave Logo */}
      <path d="M20 38 Q 28 46 36 38 Q 42 32 46 38" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M22 43 Q 30 50 38 43 Q 41 38 44 43" stroke="#f1c40f" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* Condensation Drops */}
      <circle cx="22" cy="33" r="1" fill="#ffffff" opacity="0.7" />
      <circle cx="42" cy="48" r="1.2" fill="#ffffff" opacity="0.7" />
    </svg>
  );
}

export function IceCreamIcon({ size = 48, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} style={{ display: "inline-block", verticalAlign: "middle" }}>
      <defs>
        <linearGradient id="coneGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f5b041" />
          <stop offset="100%" stopColor="#af601a" />
        </linearGradient>
        <linearGradient id="swirlGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffeef5" />
          <stop offset="50%" stopColor="#ffb6c1" />
          <stop offset="100%" stopColor="#ff8da1" />
        </linearGradient>
      </defs>
      {/* Waffle Cone */}
      <path d="M21 37 L 32 60 L 43 37 Z" fill="url(#coneGrad)" stroke="#783e08" strokeWidth="1.5" />
      {/* Waffle Crosshatch */}
      <path d="M23 41 L 39 52 M 27 37 L 36 57 M 41 41 L 25 52 M 37 37 L 28 57" stroke="#7e410b" strokeWidth="0.8" opacity="0.6" />
      {/* Ice Cream Swirl Layers */}
      {/* Bottom Swirl */}
      <ellipse cx="32" cy="36" rx="14" ry="7" fill="url(#swirlGrad)" stroke="#c74960" strokeWidth="1" />
      {/* Middle Swirl */}
      <ellipse cx="32" cy="27" rx="11" ry="6" fill="url(#swirlGrad)" stroke="#c74960" strokeWidth="1" />
      {/* Top Peak */}
      <path d="M24 23 C 24 15, 36 11, 33 6 C 30 11, 40 18, 40 23 Z" fill="url(#swirlGrad)" stroke="#c74960" strokeWidth="1" />
      {/* Rainbow Sprinkles */}
      <rect x="26" y="27" width="3" height="1.2" rx="0.6" fill="#3498db" transform="rotate(20 26 27)" />
      <rect x="34" y="24" width="3" height="1.2" rx="0.6" fill="#f1c40f" transform="rotate(-30 34 24)" />
      <rect x="30" y="33" width="3" height="1.2" rx="0.6" fill="#2ecc71" transform="rotate(45 30 33)" />
      <rect x="38" y="32" width="3" height="1.2" rx="0.6" fill="#9b59b6" transform="rotate(-15 38 32)" />
      <rect x="24" y="34" width="3" height="1.2" rx="0.6" fill="#e67e22" transform="rotate(60 24 34)" />
      {/* Cherry on top */}
      <circle cx="34" cy="6" r="3.5" fill="#c0392b" stroke="#78180e" strokeWidth="0.8" />
      <path d="M35 4 Q 40 1 42 4" stroke="#27ae60" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// ==========================================
// RAW INGREDIENT ICONS
// ==========================================

export function RawPattyIcon({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <ellipse cx="24" cy="24" rx="20" ry="14" fill="#a04030" stroke="#5a1d13" strokeWidth="1.5" />
      <ellipse cx="22" cy="22" rx="16" ry="10" fill="#be5341" />
      {/* Marbling */}
      <path d="M 14 22 Q 20 20 28 23" stroke="#f2bbb2" strokeWidth="1.5" fill="none" opacity="0.7" />
      <path d="M 18 26 Q 25 28 32 24" stroke="#f2bbb2" strokeWidth="1.2" fill="none" opacity="0.7" />
    </svg>
  );
}

export function RawChickenIcon({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <line x1="32" y1="32" x2="42" y2="42" stroke="#ebdcd0" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="22" cy="22" rx="14" ry="11" fill="#f8cfc0" stroke="#b87865" strokeWidth="1.5" transform="rotate(-30 22 22)" />
      <circle cx="43" cy="41" r="2.5" fill="#fff" stroke="#c0b0a0" strokeWidth="1" />
    </svg>
  );
}

export function RawPotatoIcon({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <g stroke="#916c27" strokeWidth="1">
        <rect x="14" y="10" width="4" height="26" rx="2" fill="#f9e79f" transform="rotate(-15 16 23)" />
        <rect x="22" y="8" width="4" height="28" rx="2" fill="#fcf3cf" />
        <rect x="30" y="10" width="4" height="26" rx="2" fill="#f9e79f" transform="rotate(15 32 23)" />
      </g>
    </svg>
  );
}

export function PizzaDoughIcon({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <ellipse cx="24" cy="24" rx="20" ry="15" fill="#fce5cd" stroke="#c28b51" strokeWidth="1.5" />
      <ellipse cx="24" cy="24" rx="15" ry="11" fill="#ea9999" />
      <circle cx="20" cy="21" r="3" fill="#cc0000" />
      <circle cx="28" cy="25" r="3" fill="#cc0000" />
    </svg>
  );
}

// ==========================================
// STATION & EQUIPMENT ICONS
// ==========================================

export function GrillStationIcon({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80">
      <defs>
        <linearGradient id="grillBody" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4a4a4a" />
          <stop offset="100%" stopColor="#1f1f1f" />
        </linearGradient>
      </defs>
      {/* Grill Stand */}
      <rect x="6" y="22" width="68" height="50" rx="6" fill="url(#grillBody)" stroke="#111" strokeWidth="2" />
      {/* Sizzling Surface */}
      <rect x="12" y="28" width="56" height="32" rx="3" fill="#2d2d2d" stroke="#000" strokeWidth="1.5" />
      {/* Grill Slats / Heat ridges */}
      {[0, 1, 2, 3, 4, 5, 6].map(i => (
        <line key={i} x1="16" y1={32 + i * 4} x2="64" y2={32 + i * 4} stroke="#ff6b35" strokeWidth="1.2" opacity="0.8" />
      ))}
      {/* Dials */}
      <circle cx="24" cy="65" r="3.5" fill="#ff4757" stroke="#333" strokeWidth="1" />
      <circle cx="40" cy="65" r="3.5" fill="#ff4757" stroke="#333" strokeWidth="1" />
      <circle cx="56" cy="65" r="3.5" fill="#ff4757" stroke="#333" strokeWidth="1" />
    </svg>
  );
}

export function FryerStationIcon({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80">
      <defs>
        <linearGradient id="fryerBody" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d1d8e0" />
          <stop offset="100%" stopColor="#778ca3" />
        </linearGradient>
        <linearGradient id="oilGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fed330" />
          <stop offset="100%" stopColor="#fa8231" />
        </linearGradient>
      </defs>
      <rect x="8" y="24" width="64" height="48" rx="6" fill="url(#fryerBody)" stroke="#4b6584" strokeWidth="2" />
      {/* Oil Vat 1 */}
      <rect x="14" y="30" width="23" height="28" rx="3" fill="url(#oilGrad)" stroke="#eb3b5a" strokeWidth="1" />
      {/* Oil Vat 2 */}
      <rect x="43" y="30" width="23" height="28" rx="3" fill="url(#oilGrad)" stroke="#eb3b5a" strokeWidth="1" />
      {/* Basket Handles */}
      <path d="M 25 30 L 25 14 Q 25 10 21 10 L 19 10" stroke="#2d3436" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M 54 30 L 54 14 Q 54 10 50 10 L 48 10" stroke="#2d3436" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Heating dials */}
      <circle cx="26" cy="64" r="3" fill="#20bf6b" />
      <circle cx="54" cy="64" r="3" fill="#20bf6b" />
    </svg>
  );
}

export function PizzaOvenIcon({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80">
      <defs>
        <linearGradient id="brickGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d35400" />
          <stop offset="100%" stopColor="#873600" />
        </linearGradient>
        <radialGradient id="fireGlow" cx="50%" cy="80%" r="70%">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="40%" stopColor="#ff793f" />
          <stop offset="100%" stopColor="#2c1a0e" />
        </radialGradient>
      </defs>
      {/* Oven Dome */}
      <path d="M 12 70 L 12 38 Q 40 8 68 38 L 68 70 Z" fill="url(#brickGrad)" stroke="#592004" strokeWidth="2" />
      {/* Brick texture lines */}
      <path d="M 20 28 Q 40 18 60 28" stroke="#f39c12" strokeWidth="1.2" fill="none" opacity="0.6" />
      <path d="M 15 44 L 65 44" stroke="#f39c12" strokeWidth="1.2" fill="none" opacity="0.6" />
      {/* Oven Mouth / Arch */}
      <path d="M 20 70 L 20 50 Q 40 34 60 50 L 60 70 Z" fill="url(#fireGlow)" stroke="#3a1303" strokeWidth="2" />
      {/* Flickering Flames inside */}
      <path d="M 28 68 Q 33 55 38 68 Q 43 52 48 68" stroke="#ff3838" strokeWidth="2" fill="#ffb142" />
    </svg>
  );
}

export function DrinkMachineIcon({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80">
      <defs>
        <linearGradient id="dispenserBody" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#eb4d4b" />
          <stop offset="100%" stopColor="#962013" />
        </linearGradient>
      </defs>
      {/* Machine Main Body */}
      <rect x="16" y="8" width="48" height="66" rx="6" fill="url(#dispenserBody)" stroke="#68150d" strokeWidth="2" />
      {/* Dispenser Header / Screen */}
      <rect x="22" y="14" width="36" height="18" rx="3" fill="#ffffff" stroke="#c0392b" strokeWidth="1" />
      <text x="40" y="27" textAnchor="middle" fontSize="10" fontWeight="900" fill="#e74c3c">COLA</text>
      {/* Dispense Nozzles */}
      <rect x="28" y="36" width="6" height="10" rx="2" fill="#535c68" />
      <rect x="46" y="36" width="6" height="10" rx="2" fill="#535c68" />
      {/* Push levers */}
      <rect x="29" y="44" width="4" height="8" rx="1" fill="#95a5a6" />
      <rect x="47" y="44" width="4" height="8" rx="1" fill="#95a5a6" />
      {/* Cup Tray */}
      <rect x="20" y="58" width="40" height="10" rx="2" fill="#30336b" />
    </svg>
  );
}

export function IceCreamMachineIcon({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80">
      <defs>
        <linearGradient id="iceMach" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f8c291" />
          <stop offset="100%" stopColor="#e55039" />
        </linearGradient>
      </defs>
      {/* Machine Chassis */}
      <rect x="18" y="10" width="44" height="62" rx="6" fill="url(#iceMach)" stroke="#b71540" strokeWidth="2" />
      {/* Top Hoppers */}
      <ellipse cx="40" cy="12" rx="16" ry="4" fill="#f6b93b" stroke="#e55039" strokeWidth="1.5" />
      {/* Dispensing handle lever */}
      <path d="M 40 28 L 40 40" stroke="#4a69bd" strokeWidth="4" strokeLinecap="round" />
      <circle cx="40" cy="26" r="4.5" fill="#e55039" />
      {/* Star nozzle */}
      <polygon points="40,43 43,49 37,49" fill="#dfe6e9" stroke="#7f8c8d" strokeWidth="1" />
      {/* Drip tray */}
      <rect x="24" y="58" width="32" height="8" rx="2" fill="#4a69bd" />
    </svg>
  );
}

// ==========================================
// CUTE CUSTOMER MASCOTS (NON-COPYRIGHT ORIGINALS)
// ==========================================

export function StarfishCustomerIcon({ size = 70, mood = "happy" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80">
      <defs>
        <radialGradient id="starGrad" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#ffeaa7" />
          <stop offset="70%" stopColor="#fdcb6e" />
          <stop offset="100%" stopColor="#e17055" />
        </radialGradient>
      </defs>
      {/* Starfish 5-point body */}
      <g stroke="#d63031" strokeWidth="2" strokeLinejoin="round">
        <path d="M 40 8 
                 Q 44 26 56 22 
                 Q 74 24 66 38 
                 Q 56 46 62 64 
                 Q 48 56 40 68 
                 Q 32 56 18 64 
                 Q 24 46 14 38 
                 Q 6 24 24 22 
                 Q 36 26 40 8 Z" 
              fill="url(#starGrad)" />
      </g>
      {/* Cute Head Bandana */}
      <path d="M 32 20 Q 40 16 48 20" stroke="#0984e3" strokeWidth="4" strokeLinecap="round" fill="none" />
      {/* Eyes */}
      <ellipse cx="34" cy="36" rx="4" ry="5.5" fill="#2d3436" />
      <ellipse cx="46" cy="36" rx="4" ry="5.5" fill="#2d3436" />
      {/* Eye Sparkles */}
      <circle cx="33" cy="34" r="1.8" fill="#ffffff" />
      <circle cx="45" cy="34" r="1.8" fill="#ffffff" />
      <circle cx="35.5" cy="38" r="0.8" fill="#ffffff" />
      <circle cx="47.5" cy="38" r="0.8" fill="#ffffff" />
      {/* Rosy Cheeks */}
      <ellipse cx="28" cy="42" rx="3.5" ry="2" fill="#ff7675" opacity="0.6" />
      <ellipse cx="52" cy="42" rx="3.5" ry="2" fill="#ff7675" opacity="0.6" />
      {/* Mouth */}
      {mood === "impatient" ? (
        <path d="M 37 46 Q 40 43 43 46" stroke="#2d3436" strokeWidth="2" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M 36 44 Q 40 50 44 44" stroke="#2d3436" strokeWidth="2" strokeLinecap="round" fill="none" />
      )}
      {/* Cute Chef Apron */}
      <path d="M 32 54 L 48 54 L 45 66 L 35 66 Z" fill="#ffffff" stroke="#0984e3" strokeWidth="1.5" />
      <text x="40" y="63" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#0984e3">★</text>
    </svg>
  );
}

export function DolphinCustomerIcon({ size = 70, mood = "happy" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80">
      <defs>
        <linearGradient id="dolpGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#74b9ff" />
          <stop offset="100%" stopColor="#0984e3" />
        </linearGradient>
      </defs>
      {/* Dolphin Hood / Head */}
      <path d="M 40 10 C 20 10, 16 32, 18 50 C 22 66, 58 66, 62 50 C 64 32, 60 10, 40 10 Z" fill="url(#dolpGrad)" stroke="#0652dd" strokeWidth="2" />
      {/* Cute Fin */}
      <path d="M 40 10 C 44 2, 48 4, 46 12 Z" fill="#0984e3" stroke="#0652dd" strokeWidth="1.5" />
      {/* Face Opening */}
      <ellipse cx="40" cy="42" rx="16" ry="14" fill="#2d3436" />
      {/* Glowing Eyes */}
      <ellipse cx="34" cy="40" rx="3.5" ry="4.5" fill="#f5cd79" />
      <ellipse cx="46" cy="40" rx="3.5" ry="4.5" fill="#f5cd79" />
      <circle cx="33" cy="39" r="1.2" fill="#fff" />
      <circle cx="45" cy="39" r="1.2" fill="#fff" />
      {/* Mouth */}
      {mood === "impatient" ? (
        <line x1="37" y1="48" x2="43" y2="48" stroke="#f5cd79" strokeWidth="1.8" strokeLinecap="round" />
      ) : (
        <path d="M 37 46 Q 40 50 43 46" stroke="#f5cd79" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      )}
      {/* Snout */}
      <ellipse cx="40" cy="26" rx="8" ry="5" fill="#81ecec" />
      {/* Blue Hoodie Zipper / Neck */}
      <rect x="34" y="62" width="12" height="12" rx="3" fill="#ffffff" stroke="#0984e3" strokeWidth="1.5" />
    </svg>
  );
}

export function CrabCustomerIcon({ size = 70, mood = "happy" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80">
      <defs>
        <radialGradient id="crabGrad" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#ff7675" />
          <stop offset="100%" stopColor="#d63031" />
        </radialGradient>
      </defs>
      {/* Claws */}
      <path d="M 18 36 Q 8 20 20 18 Q 12 28 22 28" fill="url(#crabGrad)" stroke="#c0392b" strokeWidth="1.5" />
      <path d="M 62 36 Q 72 20 60 18 Q 68 28 58 28" fill="url(#crabGrad)" stroke="#c0392b" strokeWidth="1.5" />
      {/* Crab Shell Body */}
      <ellipse cx="40" cy="46" rx="22" ry="16" fill="url(#crabGrad)" stroke="#c0392b" strokeWidth="2" />
      {/* Eye stalks */}
      <rect x="30" y="24" width="4" height="12" fill="#d63031" />
      <rect x="46" y="24" width="4" height="12" fill="#d63031" />
      <circle cx="32" cy="22" r="5" fill="#ffffff" stroke="#c0392b" strokeWidth="1.5" />
      <circle cx="48" cy="22" r="5" fill="#ffffff" stroke="#c0392b" strokeWidth="1.5" />
      <circle cx="33" cy="22" r="2.5" fill="#2d3436" />
      <circle cx="47" cy="22" r="2.5" fill="#2d3436" />
      {/* Smile */}
      {mood === "impatient" ? (
        <path d="M 36 52 Q 40 48 44 52" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M 36 49 Q 40 55 44 49" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" fill="none" />
      )}
      {/* Little Chef Hat */}
      <path d="M 36 14 Q 40 6 44 14 Z" fill="#ffffff" stroke="#bdc3c7" strokeWidth="1" />
    </svg>
  );
}

export function ChefSharkMascotIcon({ size = 120 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120">
      <defs>
        <linearGradient id="sharkBlue" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#54a0ff" />
          <stop offset="100%" stopColor="#2e86de" />
        </linearGradient>
      </defs>
      {/* Dorsal Fin */}
      <path d="M 40 45 Q 25 35 35 25 Q 48 35 44 45" fill="url(#sharkBlue)" stroke="#0abde3" strokeWidth="1.5" />
      {/* Tail Fin */}
      <path d="M 90 95 Q 110 95 105 110 Q 95 100 85 95" fill="url(#sharkBlue)" stroke="#0abde3" strokeWidth="1.5" />
      {/* Shark Body */}
      <path d="M 40 35 C 60 20, 95 35, 90 70 C 85 100, 50 105, 35 90 C 20 75, 25 45, 40 35 Z" fill="url(#sharkBlue)" stroke="#10ac84" strokeWidth="2" />
      {/* White Belly */}
      <path d="M 45 48 C 65 38, 85 55, 80 85 C 65 95, 45 85, 40 70 Z" fill="#ffffff" />
      {/* Gills */}
      <path d="M 34 58 Q 37 63 34 68" stroke="#10ac84" strokeWidth="1.5" fill="none" />
      <path d="M 30 60 Q 33 65 30 70" stroke="#10ac84" strokeWidth="1.5" fill="none" />
      {/* Sharp Happy Shark Teeth */}
      <path d="M 48 64 Q 65 52 76 66 Z" fill="#c0392b" />
      <polygon points="52,61 55,65 58,61 61,65 64,61 67,65 70,61" fill="#ffffff" />
      {/* Big Friendly Eye */}
      <circle cx="52" cy="45" r="5" fill="#222f3e" />
      <circle cx="50" cy="43" r="2" fill="#ffffff" />
      {/* Chef Hat */}
      <path d="M 50 25 C 45 10, 75 10, 70 25 Z" fill="#ffffff" stroke="#c8d6e5" strokeWidth="1.5" />
      <rect x="52" y="23" width="16" height="5" rx="1.5" fill="#ee5253" />
      {/* Chef Coat & Scarf */}
      <path d="M 42 75 L 75 75 L 72 98 L 40 98 Z" fill="#ffffff" stroke="#c8d6e5" strokeWidth="1.5" />
      <circle cx="55" cy="84" r="1.5" fill="#222f3e" />
      <circle cx="55" cy="92" r="1.5" fill="#222f3e" />
      <circle cx="62" cy="84" r="1.5" fill="#222f3e" />
      <circle cx="62" cy="92" r="1.5" fill="#222f3e" />
    </svg>
  );
}

// ==========================================
// UI & CURRENCY ICONS
// ==========================================

export function CoinIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} style={{ display: "inline-block", verticalAlign: "middle" }}>
      <defs>
        <linearGradient id="coinBlue" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#70a1ff" />
          <stop offset="100%" stopColor="#1e90ff" />
        </linearGradient>
      </defs>
      {/* Banknote / Food Coin pill from picture */}
      <rect x="2" y="7" width="28" height="18" rx="4" fill="url(#coinBlue)" stroke="#ffffff" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="5" fill="#ffffff" opacity="0.3" />
      <text x="16" y="19" textAnchor="middle" fontSize="9" fontWeight="900" fill="#ffffff">₱</text>
    </svg>
  );
}

export function ClockIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" style={{ display: "inline-block", verticalAlign: "middle" }}>
      <circle cx="18" cy="18" r="15" fill="#6c5ce7" stroke="#a29bfe" strokeWidth="2" />
      <circle cx="18" cy="18" r="11" fill="#ffffff" />
      <line x1="18" y1="18" x2="18" y2="11" stroke="#2d3436" strokeWidth="2" strokeLinecap="round" />
      <line x1="18" y1="18" x2="23" y2="18" stroke="#d63031" strokeWidth="2" strokeLinecap="round" />
      {/* Alarm Bells */}
      <circle cx="8" cy="8" r="3" fill="#a29bfe" />
      <circle cx="28" cy="8" r="3" fill="#a29bfe" />
    </svg>
  );
}

export function StarIcon({ size = 24, filled = true }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "inline-block", verticalAlign: "middle" }}>
      <polygon 
        points="12,2 15,9 22,9 17,14 19,21 12,17 5,21 7,14 2,9 9,9" 
        fill={filled ? "#f1c40f" : "#bdc3c7"} 
        stroke={filled ? "#d68910" : "#7f8c8d"} 
        strokeWidth="1.2" 
      />
    </svg>
  );
}

export function FireComboIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "inline-block", verticalAlign: "middle" }}>
      <path d="M12 2 C 10 7, 5 9, 5 15 C 5 19, 8 22, 12 22 C 16 22, 19 19, 19 15 C 19 11, 15 8, 15 5 C 13 8, 13 11, 11 11 C 12 9, 13 6, 12 2 Z" fill="#ff4757" stroke="#e84118" strokeWidth="1" />
      <path d="M12 11 C 10 13, 8 15, 8 17 C 8 19, 10 20, 12 20 C 14 20, 16 19, 16 17 C 16 15, 14 13, 14 11 Z" fill="#ffa502" />
    </svg>
  );
}
