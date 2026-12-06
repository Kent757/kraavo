import { useState, useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RestaurantArcade } from "./game/RestaurantArcade";
import "./App.css";

const stationPositions = {
  GRILL: [-3, 1.5, -2],
  INGREDIENTS: [5, 1.5, -2.5],
  PREPARATION: [3, 1.5, -2],
  INVENTORY: [0, 1.5, 0],
  CASHIER: [0, 1.5, 2]
};

const stations = {
  GRILL: {
    title: "🔥 Grill Station",
    description: "Cook your burger patties."
  },
  INGREDIENTS: {
    title: "🥬 Ingredients",
    description: "Manage your available ingredients.",
    items: ["Burger Buns", "Lettuce", "Tomatoes", "Cheese", "Beef"]
  },
  PREPARATION: {
    title: "🍔 Preparation Station",
    description: "Assemble your delicious burgers.",
    items: ["Classic Burger", "Cheeseburger", "Double Burger"]
  },
  INVENTORY: {
    title: "📦 Inventory",
    description: "Check your restaurant supplies.",
    items: ["Buns: 30", "Beef: 20", "Cheese: 25", "Lettuce: 30"]
  },
  CASHIER: {
    title: "💵 Cashier",
    description: "Manage customer payments.",
    items: ["Sales Overview", "Daily Revenue", "Customer Orders"]
  }
};

function Kitchen({ grillStatus }) {
  const pattyColor = {
    RAW: "#bd7650",
    COOKING: "#a85b36",
    COOKED: "#59301e",
    BURNT: "#17120f"
  };

  return (
    <group>
      {/* FLOOR */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
        <planeGeometry args={[16, 12]} />
        <meshStandardMaterial color="#d9c8aa" />
      </mesh>

      {/* FLOOR TILE DETAILS */}
      {Array.from({ length: 7 }, (_, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-6 + i * 2, -0.085, 0]}>
          <planeGeometry args={[0.025, 11.5]} />
          <meshStandardMaterial color="#bba88b" />
        </mesh>
      ))}

      {/* WALLS */}
      <mesh position={[0, 2.5, -4]}>
        <boxGeometry args={[16, 5, 0.3]} />
        <meshStandardMaterial color="#ead9bd" />
      </mesh>

      <mesh position={[-8, 2.5, 0]}>
        <boxGeometry args={[0.3, 5, 12]} />
        <meshStandardMaterial color="#e7d4b5" />
      </mesh>

      <mesh position={[8, 2.5, 0]}>
        <boxGeometry args={[0.3, 5, 12]} />
        <meshStandardMaterial color="#e7d4b5" />
      </mesh>

      {/* CEILING */}
      <mesh position={[0, 5.05, 0]}>
        <boxGeometry args={[16, 0.2, 12]} />
        <meshStandardMaterial color="#f6ead7" />
      </mesh>

      {/* WOODEN WALL PANELS */}
      <mesh position={[0, 0.55, -3.79]}>
        <boxGeometry args={[15.5, 1.1, 0.08]} />
        <meshStandardMaterial color="#81502f" />
      </mesh>

      {/* KRAAVO BRAND SIGN */}
      <mesh position={[0, 3.65, -3.78]}>
        <boxGeometry args={[4.8, 1.05, 0.16]} />
        <meshStandardMaterial color="#3a2116" emissive="#271208" emissiveIntensity={0.4} />
      </mesh>

      <mesh position={[0, 3.65, -3.66]}>
        <boxGeometry args={[4.5, 0.78, 0.04]} />
        <meshStandardMaterial color="#f2a43a" emissive="#d97816" emissiveIntensity={0.5} />
      </mesh>

      {/* MENU BOARDS */}
      {[-5.3, 5.3].map((x, i) => (
        <group key={i} position={[x, 3.15, -3.7]}>
          <mesh>
            <boxGeometry args={[2.7, 1.7, 0.12]} />
            <meshStandardMaterial color="#2d2119" />
          </mesh>
          <mesh position={[0, 0, 0.07]}>
            <boxGeometry args={[2.5, 1.5, 0.03]} />
            <meshStandardMaterial color="#4b3020" />
          </mesh>
          {[-0.4, 0, 0.4].map((y, j) => (
            <mesh key={j} position={[0, y, 0.1]}>
              <boxGeometry args={[1.8, 0.045, 0.02]} />
              <meshStandardMaterial color="#f5bd64" emissive="#f5bd64" emissiveIntensity={0.4} />
            </mesh>
          ))}
        </group>
      ))}

      {/* MAIN COUNTER */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[6, 1, 2]} />
        <meshStandardMaterial color="#754329" />
      </mesh>

      <mesh position={[0, 1.05, 0]}>
        <boxGeometry args={[6.2, 0.15, 2.2]} />
        <meshStandardMaterial color="#f4d6a0" />
      </mesh>

      {/* COUNTER FRONT DECORATION */}
      <mesh position={[0, 0.55, 1.015]}>
        <boxGeometry args={[4.8, 0.48, 0.035]} />
        <meshStandardMaterial color="#d88735" />
      </mesh>

      {/* GRILL */}
      <mesh position={[-3, 0.5, -2]}>
        <boxGeometry args={[2, 1, 1.5]} />
        <meshStandardMaterial color="#414141" metalness={0.5} roughness={0.4} />
      </mesh>

      <mesh position={[-3, 1.05, -2]}>
        <boxGeometry args={[2.1, 0.12, 1.6]} />
        <meshStandardMaterial color="#252525" metalness={0.7} roughness={0.3} />
      </mesh>

      {grillStatus !== "EMPTY" && (
        <mesh position={[-3, 1.2, -2]}>
          <cylinderGeometry args={[0.55, 0.55, 0.16, 32]} />
          <meshStandardMaterial color={pattyColor[grillStatus]} />
        </mesh>
      )}

      {/* REFRIGERATOR */}
      <mesh position={[5, 1.3, -2.5]}>
        <boxGeometry args={[1.5, 2.6, 1.5]} />
        <meshStandardMaterial color="#dce5eb" metalness={0.35} roughness={0.3} />
      </mesh>

      <mesh position={[4.65, 1.3, -1.73]}>
        <boxGeometry args={[0.06, 1.9, 0.04]} />
        <meshStandardMaterial color="#777777" metalness={0.8} />
      </mesh>

      {/* PREPARATION TABLE */}
      <mesh position={[3, 0.6, -2]}>
        <boxGeometry args={[2.5, 1.2, 1.5]} />
        <meshStandardMaterial color="#b77b48" />
      </mesh>

      {/* INGREDIENTS */}
      {[-1.5, -0.7, 0.1].map((x, index) => (
        <mesh key={index} position={[x, 1.2, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.12, 32]} />
          <meshStandardMaterial color={["#e8b34b", "#60a84f", "#d84b32"][index]} />
        </mesh>
      ))}

      {/* DINING TABLES */}
      {[-5.5, 5.5].map((x, i) => (
        <group key={i} position={[x, 0, 2.5]}>
          <mesh position={[0, 0.85, 0]}>
            <boxGeometry args={[2, 0.15, 1.5]} />
            <meshStandardMaterial color="#81502f" />
          </mesh>
          {[[-0.8, -0.55], [0.8, -0.55], [-0.8, 0.55], [0.8, 0.55]].map(([cx, cz], j) => (
            <mesh key={j} position={[cx, 0.42, cz]}>
              <boxGeometry args={[0.35, 0.8, 0.35]} />
              <meshStandardMaterial color="#d58b42" />
            </mesh>
          ))}
          {[[-0.8, -0.55], [0.8, -0.55], [-0.8, 0.55], [0.8, 0.55]].map(([cx, cz], j) => (
            <mesh key={j} position={[cx, 0.85, cz]}>
              <boxGeometry args={[0.55, 0.12, 0.55]} />
              <meshStandardMaterial color="#a45e32" />
            </mesh>
          ))}
        </group>
      ))}

      {/* WINDOWS */}
      {[-5.3, 5.3].map((x, i) => (
        <group key={i} position={[x, 2.9, -3.78]}>
          <mesh>
            <boxGeometry args={[2.3, 1.3, 0.06]} />
            <meshStandardMaterial color="#49301f" />
          </mesh>
          <mesh position={[0, 0, 0.04]}>
            <boxGeometry args={[2.1, 1.1, 0.025]} />
            <meshStandardMaterial color="#8dc9df" metalness={0.1} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.07]}>
            <boxGeometry args={[0.06, 1.1, 0.04]} />
            <meshStandardMaterial color="#754329" />
          </mesh>
          <mesh position={[0, 0, 0.07]}>
            <boxGeometry args={[2.1, 0.06, 0.04]} />
            <meshStandardMaterial color="#754329" />
          </mesh>
        </group>
      ))}

      {/* HANGING LIGHTS */}
      {[-5, -2.5, 0, 2.5, 5].map((x, i) => (
        <group key={i} position={[x, 4.8, 0]}>
          <mesh position={[0, -0.45, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.9, 8]} />
            <meshStandardMaterial color="#49301f" />
          </mesh>
          <mesh position={[0, -0.95, 0]}>
            <cylinderGeometry args={[0.15, 0.38, 0.28, 24]} />
            <meshStandardMaterial color="#d88a35" emissive="#d88a35" emissiveIntensity={0.25} />
          </mesh>
          <pointLight position={[0, -1.1, 0]} intensity={0.5} distance={5} color="#ffbd72" />
        </group>
      ))}

      {/* DECORATIVE PLANTS */}
      {[-7, 7].map((x, i) => (
        <group key={i} position={[x, 0, 3.8]}>
          <mesh position={[0, 0.25, 0]}>
            <cylinderGeometry args={[0.35, 0.28, 0.5, 16]} />
            <meshStandardMaterial color="#a45e32" />
          </mesh>
          {[0, 1, 2, 3, 4].map((leaf, j) => (
            <mesh key={j} position={[Math.cos(j * 1.25) * 0.18, 0.75 + (j % 2) * 0.15, Math.sin(j * 1.25) * 0.18]} rotation={[0, j * 1.25, 0.4]}>
              <sphereGeometry args={[0.18, 12, 12]} />
              <meshStandardMaterial color="#43834a" />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

const crossingTrafficState = { active: false };

function ExteriorEnvironment() {
  const { camera } = useThree();
  const leftDoor = useRef(null);
  const rightDoor = useRef(null);
  const cars = useRef([]);
  const carSpeeds = useRef([]);
  const walkers = useRef([]);
  const leftLegs = useRef([]);
  const rightLegs = useRef([]);
  const leftArms = useRef([]);
  const rightArms = useRef([]);

  useFrame((_, delta) => {
    // AUTOMATIC SLIDING GLASS DOOR
    const nearEntrance =
      camera.position.z > 3.8 &&
      camera.position.z < 9.5 &&
      Math.abs(camera.position.x) < 2.8;

    const doorOffset = nearEntrance ? 2.05 : 0.95;

    if (leftDoor.current) {
      leftDoor.current.position.x = THREE.MathUtils.damp(
        leftDoor.current.position.x,
        -doorOffset,
        7,
        delta
      );
    }

    if (rightDoor.current) {
      rightDoor.current.position.x = THREE.MathUtils.damp(
        rightDoor.current.position.x,
        doorOffset,
        7,
        delta
      );
    }

    // TRAFFIC STOP FOR PEDESTRIAN CROSSING
    cars.current.forEach((car, i) => {
      if (!car) return;

      const crossingOccupied = crossingTrafficState.active;
      const approachingCrossing = car.position.x >= -9 && car.position.x <= 5;
      const shouldStop = crossingOccupied && approachingCrossing;

      const targetSpeed = shouldStop ? 0 : 3.5 + i * 1.2;
      const currentSpeed = carSpeeds.current[i] ?? 0;

      carSpeeds.current[i] = THREE.MathUtils.damp(
        currentSpeed,
        targetSpeed,
        3,
        delta
      );

      car.position.x += delta * carSpeeds.current[i];

      if (car.position.x > 22) {
        car.position.x = -22;
        carSpeeds.current[i] = 3.5 + i * 1.2;
      }
    });
    // ROBLOX WALKING ANIMATION
    walkers.current.forEach((person, i) => {
      if (!person) return;

      const speed = 0.7 + i * 0.15;
      const time = performance.now() * 0.004 + i * 2;
      const swing = Math.sin(time) * 0.48;

      // Move forward
      person.position.x += delta * speed;

      if (person.position.x > 11) {
        person.position.x = -11;
      }

      // Face walking direction
      person.rotation.y = -Math.PI / 2;

      // Natural body bounce
      person.position.y = Math.abs(Math.sin(time * 2)) * 0.045;

      // Alternating legs
      if (leftLegs.current[i]) {
        leftLegs.current[i].rotation.z = swing;
      }

      if (rightLegs.current[i]) {
        rightLegs.current[i].rotation.z = -swing;
      }

      // Arms swing opposite to legs
      if (leftArms.current[i]) {
        leftArms.current[i].rotation.z = -swing * 0.7;
      }

      if (rightArms.current[i]) {
        rightArms.current[i].rotation.z = swing * 0.7;
      }
    });
  });

  const carColors = ["#d94b3d", "#3479bd", "#e6b642"];

  return (
    <group>
      {/* GLASS STOREFRONT */}
      {[-5.9, -3.1, 3.1, 5.9].map((x, i) => (
        <mesh key={i} position={[x, 2.5, 5.9]}>
          <boxGeometry args={[2.1, 4.8, 0.1]} />
          <meshPhysicalMaterial
            color="#a9dce9"
            transparent
            opacity={0.22}
            roughness={0.08}
            transmission={0.35}
          />
        </mesh>
      ))}
            {/* AUTOMATIC DOUBLE SLIDING GLASS DOORS */}
      <group ref={leftDoor} position={[-0.95, 0, 5.9]}>
        {/* Left glass panel */}
        <mesh position={[0, 2.5, 0]}>
          <boxGeometry args={[1.8, 4.7, 0.12]} />
          <meshPhysicalMaterial
            color="#b8e5ee"
            transparent
            opacity={0.3}
            roughness={0.08}
            metalness={0.15}
            transmission={0.45}
            thickness={0.08}
          />
        </mesh>
        {/* Brown frame */}
        {[-0.87, 0.87].map((x, i) => (
          <mesh key={i} position={[x, 2.5, 0]}>
            <boxGeometry args={[0.09, 4.8, 0.16]} />
            <meshStandardMaterial color="#59331f" metalness={0.25} />
          </mesh>
        ))}
        <mesh position={[0, 0.12, 0]}>
          <boxGeometry args={[1.8, 0.1, 0.16]} />
          <meshStandardMaterial color="#59331f" />
        </mesh>
        <mesh position={[0, 4.88, 0]}>
          <boxGeometry args={[1.8, 0.1, 0.16]} />
          <meshStandardMaterial color="#59331f" />
        </mesh>
        {/* Door handle */}
        <mesh position={[0.72, 2.3, 0.13]}>
          <boxGeometry args={[0.07, 0.75, 0.08]} />
          <meshStandardMaterial color="#d6d0c3" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      <group ref={rightDoor} position={[0.95, 0, 5.9]}>
        {/* Right glass panel */}
        <mesh position={[0, 2.5, 0]}>
          <boxGeometry args={[1.8, 4.7, 0.12]} />
          <meshPhysicalMaterial
            color="#b8e5ee"
            transparent
            opacity={0.3}
            roughness={0.08}
            metalness={0.15}
            transmission={0.45}
            thickness={0.08}
          />
        </mesh>
        {/* Brown frame */}
        {[-0.87, 0.87].map((x, i) => (
          <mesh key={i} position={[x, 2.5, 0]}>
            <boxGeometry args={[0.09, 4.8, 0.16]} />
            <meshStandardMaterial color="#59331f" metalness={0.25} />
          </mesh>
        ))}
        <mesh position={[0, 0.12, 0]}>
          <boxGeometry args={[1.8, 0.1, 0.16]} />
          <meshStandardMaterial color="#59331f" />
        </mesh>
        <mesh position={[0, 4.88, 0]}>
          <boxGeometry args={[1.8, 0.1, 0.16]} />
          <meshStandardMaterial color="#59331f" />
        </mesh>
        {/* Door handle */}
        <mesh position={[-0.72, 2.3, 0.13]}>
          <boxGeometry args={[0.07, 0.75, 0.08]} />
          <meshStandardMaterial color="#d6d0c3" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
{/* STOREFRONT FRAMES */}
      {[-7.2, -4.1, -2, 2, 4.1, 7.2].map((x, i) => (
        <mesh key={i} position={[x, 2.5, 5.85]}>
          <boxGeometry args={[0.12, 5, 0.2]} />
          <meshStandardMaterial color="#754329" />
        </mesh>
      ))}

      {/* EXPANDED NEIGHBORHOOD GROUND */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 10]}>
        <planeGeometry args={[70, 70]} />
        <meshStandardMaterial color="#71965b" />
      </mesh>
      {/* SIDEWALK */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 8.2]}>
        <planeGeometry args={[40, 4.5]} />
        <meshStandardMaterial color="#b8b0a2" />
      </mesh>

      {/* ROAD */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.09, 15]}>
        <planeGeometry args={[44, 10]} />
        <meshStandardMaterial color="#42464b" />
      </mesh>

      {/* ROAD MARKINGS */}
      {[-18, -12, -6, 0, 6, 12, 18].map((x, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[x, -0.075, 15]}>
          <planeGeometry args={[3, 0.12]} />
          <meshStandardMaterial color="#f5d77b" />
        </mesh>
      ))}

      {/* NEIGHBORING SHOPS */}
      {[-1, 1].map((side, i) => (
        <group key={i} position={[side * 12, 0, 3]}>
          <mesh position={[0, 2.5, 0]}>
            <boxGeometry args={[7, 5, 0.5]} />
            <meshStandardMaterial color={i === 0 ? "#d77b47" : "#6d9a91"} />
          </mesh>
          <mesh position={[0, 5.2, 0]}>
            <boxGeometry args={[7.5, 0.4, 0.8]} />
            <meshStandardMaterial color="#563423" />
          </mesh>
          <mesh position={[0, 3, 0.3]}>
            <boxGeometry args={[3.5, 1.8, 0.08]} />
            <meshStandardMaterial color="#8ac5d5" />
          </mesh>
          <mesh position={[0, 4.4, 0.38]}>
            <boxGeometry args={[4.5, 0.65, 0.15]} />
            <meshStandardMaterial color="#3a2419" />
          </mesh>
        </group>
      ))}

      {/* MOVING CARS */}
      {[-16, -4, 8].map((startX, i) => (
        <group
          key={i}
          ref={el => cars.current[i] = el}
          position={[startX, 0, 14 + (i % 2) * 2]}
        >
          <mesh position={[0, 0.65, 0]}>
            <boxGeometry args={[4, 0.8, 1.8]} />
            <meshStandardMaterial color={carColors[i]} metalness={0.2} roughness={0.4} />
          </mesh>

          <mesh position={[0, 1.2, -0.1]}>
            <boxGeometry args={[2, 0.65, 1.55]} />
            <meshStandardMaterial color="#a9dce9" metalness={0.2} roughness={0.2} />
          </mesh>

          {[-1.25, 1.25].map((z, j) => (
            <group key={j} position={[0, 0.35, z]}>
              {[-1, 1].map((wheelX, k) => (
                <mesh
                  key={k}
                  position={[wheelX, 0, 0]}
                  rotation={[0, 0, Math.PI / 2]}
                >
                  <cylinderGeometry args={[0.35, 0.35, 0.2, 20]} />
                  <meshStandardMaterial color="#202020" />
                </mesh>
              ))}
            </group>
          ))}

          {/* HEADLIGHTS */}
          {[-0.55, 0.55].map((z, j) => (
            <mesh key={j} position={[2.01, 0.72, z]}>
              <boxGeometry args={[0.05, 0.2, 0.35]} />
              <meshStandardMaterial color="#fff1b5" emissive="#fff1b5" emissiveIntensity={1.5} />
            </mesh>
          ))}
        </group>
      ))}

            {/* ROBLOX STYLE WALKING PEDESTRIANS */}
      {[-9, -3, 3, 9].map((startX, i) => {
        const shirts = ["#e74c3c", "#2878d0", "#f0b52f", "#36a66a"];
        const pants = ["#263b63", "#30343b", "#65452f", "#343b50"];
        const skins = ["#f0bd91", "#d99b70", "#edc49b", "#b87952"];
        const hairs = ["#38251b", "#171717", "#704322", "#29201b"];

        return (
          <group
            key={i}
            ref={el => walkers.current[i] = el}
            position={[startX, 0, 8.5]}
          >
            {/* BLOCKY TORSO */}
            <mesh position={[0, 1.15, 0]}>
              <boxGeometry args={[0.62, 0.78, 0.32]} />
              <meshStandardMaterial color={shirts[i]} roughness={0.85} />
            </mesh>

            {/* NECK */}
            <mesh position={[0, 1.59, 0]}>
              <boxGeometry args={[0.2, 0.18, 0.2]} />
              <meshStandardMaterial color={skins[i]} />
            </mesh>

            {/* SQUARE HEAD */}
            <group position={[0, 1.9, 0]}>
              <mesh>
                <boxGeometry args={[0.52, 0.52, 0.48]} />
                <meshStandardMaterial color={skins[i]} />
              </mesh>

              {/* HAIR */}
              <mesh position={[0, 0.25, 0]}>
                <boxGeometry args={[0.55, 0.13, 0.5]} />
                <meshStandardMaterial color={hairs[i]} />
              </mesh>

              {/* EYES */}
              {[-0.12, 0.12].map((x, j) => (
                <mesh key={j} position={[x, 0.04, -0.246]}>
                  <boxGeometry args={[0.055, 0.07, 0.018]} />
                  <meshStandardMaterial color="#252525" />
                </mesh>
              ))}

              {/* SMILE */}
              <mesh position={[0, -0.105, -0.25]}>
                <boxGeometry args={[0.13, 0.025, 0.018]} />
                <meshStandardMaterial color="#713b35" />
              </mesh>
            </group>

            {/* LEFT ARM */}
            <group position={[-0.39, 1.43, 0]}>
              <mesh position={[0, -0.28, 0]}>
                <boxGeometry args={[0.2, 0.65, 0.24]} />
                <meshStandardMaterial color={shirts[i]} />
              </mesh>
              <mesh position={[0, -0.64, 0]}>
                <boxGeometry args={[0.19, 0.16, 0.2]} />
                <meshStandardMaterial color={skins[i]} />
              </mesh>
            </group>

            {/* RIGHT ARM */}
            <group position={[0.39, 1.43, 0]}>
              <mesh position={[0, -0.28, 0]}>
                <boxGeometry args={[0.2, 0.65, 0.24]} />
                <meshStandardMaterial color={shirts[i]} />
              </mesh>
              <mesh position={[0, -0.64, 0]}>
                <boxGeometry args={[0.19, 0.16, 0.2]} />
                <meshStandardMaterial color={skins[i]} />
              </mesh>
            </group>

            {/* LEFT LEG */}
            <group
              ref={el => leftLegs.current[i] = el}
              position={[-0.17, 0.76, 0]}
            >
              <mesh position={[0, -0.36, 0]}>
                <boxGeometry args={[0.25, 0.72, 0.28]} />
                <meshStandardMaterial color={pants[i]} />
              </mesh>
              <mesh position={[0, -0.74, -0.035]}>
                <boxGeometry args={[0.29, 0.15, 0.38]} />
                <meshStandardMaterial color="#242424" />
              </mesh>
            </group>

            {/* RIGHT LEG */}
            <group
              ref={el => rightLegs.current[i] = el}
              position={[0.17, 0.76, 0]}
            >
              <mesh position={[0, -0.36, 0]}>
                <boxGeometry args={[0.25, 0.72, 0.28]} />
                <meshStandardMaterial color={pants[i]} />
              </mesh>
              <mesh position={[0, -0.74, -0.035]}>
                <boxGeometry args={[0.29, 0.15, 0.38]} />
                <meshStandardMaterial color="#242424" />
              </mesh>
            </group>
          </group>
        );
      })}

      {/* COLORFUL NEIGHBORHOOD HOUSES */}
      {[-1, 1].map((side, i) => (
        <group key={"house-" + i} position={[side * 19, 0, 1]}>
          {/* HOUSE BODY */}
          <mesh position={[0, 2, 0]}>
            <boxGeometry args={[5, 4, 4]} />
            <meshStandardMaterial color={i === 0 ? "#f2bd78" : "#83b9a4"} />
          </mesh>

          {/* ROOF */}
          <mesh position={[0, 4.35, 0]} rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[4.2, 0.25, 4.6]} />
            <meshStandardMaterial color={i === 0 ? "#a74735" : "#405c83"} />
          </mesh>

          {/* FRONT DOOR */}
          <mesh position={[0, 1, 2.04]}>
            <boxGeometry args={[0.9, 2, 0.08]} />
            <meshStandardMaterial color="#68432d" />
          </mesh>

          {/* WINDOWS */}
          {[-1.5, 1.5].map((x, j) => (
            <group key={j} position={[x, 2.5, 2.06]}>
              <mesh>
                <boxGeometry args={[1, 1, 0.08]} />
                <meshStandardMaterial color="#8ed7ec" metalness={0.2} />
              </mesh>
              <mesh>
                <boxGeometry args={[0.08, 1, 0.1]} />
                <meshStandardMaterial color="#fff0d4" />
              </mesh>
              <mesh>
                <boxGeometry args={[1, 0.08, 0.1]} />
                <meshStandardMaterial color="#fff0d4" />
              </mesh>
            </group>
          ))}

          {/* GARDEN */}
          <mesh position={[0, 0.12, 3.2]}>
            <boxGeometry args={[5.5, 0.2, 1.5]} />
            <meshStandardMaterial color="#60904e" />
          </mesh>

          {[-2, 2].map((x, j) => (
            <mesh key={j} position={[x, 0.55, 3.2]}>
              <sphereGeometry args={[0.45, 10, 10]} />
              <meshStandardMaterial color="#43834a" />
            </mesh>
          ))}
        </group>
      ))}

      {/* STREET FOOD VENDOR STALLS */}
      {[-5.5, 5.5].map((x, i) => (
        <group key={"vendor-stall-" + i} position={[x, 0, 7.1]}>
          {/* STALL COUNTER */}
          <mesh position={[0, 0.75, 0]}>
            <boxGeometry args={[2.4, 1.3, 1]} />
            <meshStandardMaterial color="#8b512e" />
          </mesh>

          {/* COUNTER TOP */}
          <mesh position={[0, 1.45, 0]}>
            <boxGeometry args={[2.6, 0.15, 1.2]} />
            <meshStandardMaterial color="#f0c27b" />
          </mesh>

          {/* CANOPY */}
          <mesh position={[0, 2.65, 0]}>
            <boxGeometry args={[2.8, 0.18, 1.5]} />
            <meshStandardMaterial color={i === 0 ? "#df5747" : "#e6b841"} />
          </mesh>

          {/* CANOPY POSTS */}
          {[-1.2, 1.2].map((px, j) => (
            <mesh key={j} position={[px, 2, 0]}>
              <boxGeometry args={[0.1, 1.3, 0.1]} />
              <meshStandardMaterial color="#68432d" />
            </mesh>
          ))}

          {/* FOOD DISPLAY */}
          {[-0.7, 0, 0.7].map((px, j) => (
            <mesh key={j} position={[px, 1.58, -0.1]}>
              <cylinderGeometry args={[0.22, 0.22, 0.12, 12]} />
              <meshStandardMaterial color={["#e4a13d", "#c85b38", "#e8c46b"][j]} />
            </mesh>
          ))}

          {/* VENDOR - BLOCKY CHARACTER */}
          <group position={[0, 0, -0.8]}>
            <mesh position={[0, 1.25, 0]}>
              <boxGeometry args={[0.55, 0.7, 0.3]} />
              <meshStandardMaterial color={i === 0 ? "#e45b42" : "#367cbd"} />
            </mesh>

            <mesh position={[0, 1.85, 0]}>
              <boxGeometry args={[0.48, 0.48, 0.45]} />
              <meshStandardMaterial color="#d99b70" />
            </mesh>

            <mesh position={[0, 2.1, 0]}>
              <boxGeometry args={[0.52, 0.13, 0.48]} />
              <meshStandardMaterial color="#38251b" />
            </mesh>

            {[-0.1, 0.1].map((eye, j) => (
              <mesh key={j} position={[eye, 1.9, 0.23]}>
                <boxGeometry args={[0.05, 0.06, 0.02]} />
                <meshStandardMaterial color="#202020" />
              </mesh>
            ))}

            {[-0.16, 0.16].map((leg, j) => (
              <mesh key={j} position={[leg, 0.65, 0]}>
                <boxGeometry args={[0.2, 0.55, 0.22]} />
                <meshStandardMaterial color="#303b53" />
              </mesh>
            ))}
          </group>

          {/* STALL SIGN */}
          <mesh position={[0, 2.15, 0.78]}>
            <boxGeometry args={[1.8, 0.35, 0.08]} />
            <meshStandardMaterial color="#49301f" />
          </mesh>
        </group>
      ))}
      {/* CONNECTING NEIGHBORHOOD ROAD */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.085, 26]}>
        <planeGeometry args={[8, 22]} />
        <meshStandardMaterial color="#42464b" />
      </mesh>

      {/* ROAD CENTER LINES */}
      {[-1, 1].map((side, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[side * 1.5, -0.065, 25]}
        >
          <planeGeometry args={[0.12, 16]} />
          <meshStandardMaterial color="#f5d77b" />
        </mesh>
      ))}

      {/* PEDESTRIAN CROSSING - MAIN ROAD */}
      {[-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5].map((x, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[x, -0.055, 15]}
        >
          <planeGeometry args={[0.55, 4]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      ))}

      {/* PEDESTRIAN CROSSING - CONNECTING ROAD */}
      {[-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5].map((z, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.045, 15 + z]}
        >
          <planeGeometry args={[4, 0.55]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      ))}

      {/* INTERSECTION SIDEWALKS */}
      {[-1, 1].map((side, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[side * 5.2, -0.07, 15]}
        >
          <planeGeometry args={[2.4, 10]} />
          <meshStandardMaterial color="#b8b0a2" />
        </mesh>
      ))}

      {/* TRAFFIC LIGHT POLES */}
      {[
        [-5, 0, 1],
        [5, 0, -1]
      ].map(([x, y, direction], i) => (
        <group key={i} position={[x, 0, 15 + direction * 5.5]}>
          <mesh position={[0, 2.3, 0]}>
            <cylinderGeometry args={[0.08, 0.1, 4.6, 10]} />
            <meshStandardMaterial color="#343434" />
          </mesh>
          <mesh position={[0, 4.3, 0]}>
            <boxGeometry args={[0.4, 1, 0.35]} />
            <meshStandardMaterial color="#242424" />
          </mesh>
          {[-0.3, 0, 0.3].map((yPos, j) => (
            <mesh key={j} position={[0, 4.3 + yPos, 0.19]}>
              <sphereGeometry args={[0.09, 12, 12]} />
              <meshStandardMaterial
                color={["#e84141", "#e8c33b", "#42b85b"][j]}
                emissive={["#e84141", "#e8c33b", "#42b85b"][j]}
                emissiveIntensity={0.5}
              />
            </mesh>
          ))}
        </group>
      ))}
      {/* RESIDENTIAL AND COMMERCIAL DISTRICT */}

      {/* LEFT SIDE HOUSES */}
      {[-1, 1].map((side, i) => (
        <group key={"district-house-" + i} position={[-10, 0, 13 + i * 15]}>
          <mesh position={[0, 2, 0]}>
            <boxGeometry args={[5, 4, 5]} />
            <meshStandardMaterial color={i === 0 ? "#e9b77e" : "#8db9a2"} />
          </mesh>
          <mesh position={[0, 4.2, 0]}>
            <boxGeometry args={[5.5, 0.35, 5.5]} />
            <meshStandardMaterial color={i === 0 ? "#a74735" : "#405c83"} />
          </mesh>
          <mesh position={[0, 1, 2.55]}>
            <boxGeometry args={[1, 2, 0.12]} />
            <meshStandardMaterial color="#68432d" />
          </mesh>
          {[-1.5, 1.5].map((x, j) => (
            <mesh key={j} position={[x, 2.5, 2.56]}>
              <boxGeometry args={[1, 1, 0.12]} />
              <meshStandardMaterial color="#8ed7ec" />
            </mesh>
          ))}
          <mesh position={[0, 0.15, 3.5]}>
            <boxGeometry args={[6, 0.25, 1.2]} />
            <meshStandardMaterial color="#60904e" />
          </mesh>
        </group>
      ))}

      {/* RIGHT SIDE APARTMENTS */}
      {[-1, 1].map((side, i) => (
        <group key={"district-apartment-" + i} position={[10, 0, 13 + i * 15]}>
          <mesh position={[0, 3.5, 0]}>
            <boxGeometry args={[6, 7, 5]} />
            <meshStandardMaterial color={i === 0 ? "#d98c66" : "#8b9fc2"} />
          </mesh>
          <mesh position={[0, 7.1, 0]}>
            <boxGeometry args={[6.5, 0.3, 5.5]} />
            <meshStandardMaterial color="#493b39" />
          </mesh>

          {[1.8, 4, 6].map((y, j) => (
            <group key={j}>
              {[-1.8, 1.8].map((x, k) => (
                <mesh key={k} position={[x, y, 2.56]}>
                  <boxGeometry args={[1.1, 1.1, 0.1]} />
                  <meshStandardMaterial color="#9dd8e8" />
                </mesh>
              ))}
            </group>
          ))}

          <mesh position={[0, 1, 2.56]}>
            <boxGeometry args={[1.2, 2, 0.12]} />
            <meshStandardMaterial color="#593c2b" />
          </mesh>
          <mesh position={[0, 0.12, 3.5]}>
            <boxGeometry args={[7, 0.2, 1.5]} />
            <meshStandardMaterial color="#777777" />
          </mesh>
        </group>
      ))}

      {/* SMALL SARI-SARI STORE */}
      <group position={[-10, 0, 27]}>
        <mesh position={[0, 1.7, 0]}>
          <boxGeometry args={[5, 3.4, 4]} />
          <meshStandardMaterial color="#e7c47d" />
        </mesh>
        <mesh position={[0, 3.55, 0]}>
          <boxGeometry args={[5.5, 0.35, 4.5]} />
          <meshStandardMaterial color="#b44b3d" />
        </mesh>
        <mesh position={[0, 2, 2.06]}>
          <boxGeometry args={[2.2, 1.2, 0.12]} />
          <meshStandardMaterial color="#5a3725" />
        </mesh>
        <mesh position={[0, 3, 2.12]}>
          <boxGeometry args={[3, 0.55, 0.12]} />
          <meshStandardMaterial color="#3a2116" />
        </mesh>
        <mesh position={[0, 3, 2.2]}>
          <boxGeometry args={[2.5, 0.25, 0.04]} />
          <meshStandardMaterial color="#f5d77b" emissive="#f5d77b" emissiveIntensity={0.3} />
        </mesh>
      </group>

      {/* RIGHT SIDE MINI MARKET */}
      <group position={[10, 0, 27]}>
        <mesh position={[0, 2, 0]}>
          <boxGeometry args={[5, 4, 4]} />
          <meshStandardMaterial color="#75a9a0" />
        </mesh>
        <mesh position={[0, 4.1, 0]}>
          <boxGeometry args={[5.5, 0.3, 4.5]} />
          <meshStandardMaterial color="#405c83" />
        </mesh>
        <mesh position={[0, 2, 2.06]}>
          <boxGeometry args={[2.5, 1.5, 0.12]} />
          <meshStandardMaterial color="#8ed7ec" />
        </mesh>
        <mesh position={[0, 3.4, 2.12]}>
          <boxGeometry args={[3.5, 0.55, 0.12]} />
          <meshStandardMaterial color="#49301f" />
        </mesh>
      </group>
      <BarangayJeepney />
      <JeepneyStopPassengers />
      <CrossingPedestrians />

      {/* STREET LIGHTS */}
      {[-15, 15].map((x, i) => (
        <group key={i} position={[x, 0, 9]}>
          <mesh position={[0, 2.5, 0]}>
            <cylinderGeometry args={[0.09, 0.12, 5, 12]} />
            <meshStandardMaterial color="#343434" />
          </mesh>
          <mesh position={[0, 5, 0]}>
            <sphereGeometry args={[0.25, 16, 16]} />
            <meshStandardMaterial color="#ffe3a0" emissive="#ffbd55" emissiveIntensity={1.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

const jeepneyStopState = { active: false };
const jeepneyCollisionState = { x: 0, z: 16, active: true };

function BarangayJeepney() {
  const jeep = useRef(null);
  const wheels = useRef([]);
  const stopTimer = useRef(0);
  const stopped = useRef(false);

  useFrame((_, delta) => {
    if (!jeep.current) return;

    jeepneyCollisionState.x = jeep.current.position.x;
jeepneyCollisionState.z = jeep.current.position.z;
    const z = jeep.current.position.z;

    if (!stopped.current && z >= 25.5) {
      stopped.current = true;
      stopTimer.current = 4;
      jeepneyStopState.active = true;
    }

    if (stopped.current) {
      stopTimer.current -= delta;

      if (stopTimer.current <= 0) {
        stopped.current = false;
        jeepneyStopState.active = false;
      }
    } else {
      jeep.current.position.z += delta * 3.2;

      if (jeep.current.position.z > 36) {
        jeep.current.position.z = 16;
      }
    }

    wheels.current.forEach(wheel => {
      if (wheel) wheel.rotation.x += delta * 5;
    });
  });

  return (
    <group ref={jeep} position={[0, 0, 16]}>
      {/* LOWER BODY */}
      <mesh position={[0, 0.85, 0]}>
        <boxGeometry args={[2, 1.1, 4.8]} />
        <meshStandardMaterial color="#e7b52e" metalness={0.55} roughness={0.3} />
      </mesh>

      {/* FRONT HOOD */}
      <mesh position={[0, 1.05, 2.05]}>
        <boxGeometry args={[1.85, 0.55, 0.65]} />
        <meshStandardMaterial color="#d94432" metalness={0.5} />
      </mesh>

      {/* ROOF */}
      <mesh position={[0, 1.85, -0.15]}>
        <boxGeometry args={[2.05, 0.16, 3.4]} />
        <meshStandardMaterial color="#2479a5" metalness={0.4} />
      </mesh>

      {/* WINDSHIELD */}
      <mesh position={[0, 1.55, 1.55]}>
        <boxGeometry args={[1.65, 0.65, 0.08]} />
        <meshStandardMaterial color="#9de4ed" transparent opacity={0.75} />
      </mesh>

      {/* SIDE WINDOWS */}
      {[-1, 1].map(side => (
        <mesh key={side} position={[side * 1.01, 1.48, -0.25]}>
          <boxGeometry args={[0.06, 0.58, 2.7]} />
          <meshStandardMaterial color="#9de4ed" transparent opacity={0.65} />
        </mesh>
      ))}

      {/* CHROME BUMPERS */}
      {[-1, 1].map(side => (
        <mesh key={side} position={[0, 0.48, side * 2.43]}>
          <boxGeometry args={[2.2, 0.14, 0.15]} />
          <meshStandardMaterial color="#d9d9d9" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}

      {/* HEADLIGHTS */}
      {[-0.68, 0.68].map(x => (
        <mesh key={x} position={[x, 0.95, 2.39]}>
          <cylinderGeometry args={[0.19, 0.19, 0.12, 16]} />
          <meshStandardMaterial color="#fff3b0" emissive="#ffe28a" emissiveIntensity={1.2} />
        </mesh>
      ))}

      {/* WHEELS */}
      {[-0.95, 0.95].map((x, i) =>
        [-1.55, 1.55].map((z, j) => (
          <group
            key={`${i}-${j}`}
            ref={el => wheels.current[i * 2 + j] = el}
            position={[x, 0.42, z]}
          >
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.4, 0.4, 0.22, 20]} />
              <meshStandardMaterial color="#171717" roughness={0.9} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.2, 0.2, 0.24, 16]} />
              <meshStandardMaterial color="#c5c5c5" metalness={0.9} />
            </mesh>
          </group>
        ))
      )}

      {/* DRIVER */}
      <group position={[0, 1.12, 1.1]}>
        <mesh position={[0, 0.38, 0]}>
          <boxGeometry args={[0.42, 0.55, 0.35]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, 0.78, 0]}>
          <sphereGeometry args={[0.22, 16, 16]} />
          <meshStandardMaterial color="#b87950" />
        </mesh>
        <mesh position={[0, 0.83, 0.04]}>
          <boxGeometry args={[0.4, 0.1, 0.32]} />
          <meshStandardMaterial color="#24201c" />
        </mesh>
      </group>

      {/* PASSENGERS */}
      {[-0.55, 0.55].map((x, i) => (
        <group key={i} position={[x, 1.05, -0.55]}>
          <mesh position={[0, 0.35, 0]}>
            <boxGeometry args={[0.35, 0.48, 0.32]} />
            <meshStandardMaterial color={i === 0 ? "#db694b" : "#56a67b"} />
          </mesh>
          <mesh position={[0, 0.7, 0]}>
            <sphereGeometry args={[0.17, 12, 12]} />
            <meshStandardMaterial color="#b87950" />
          </mesh>
        </group>
      ))}

      {/* DECORATIVE SIDE STRIPES */}
      {[-1, 1].map(side => (
        <mesh key={side} position={[side * 1.02, 0.92, 0]}>
          <boxGeometry args={[0.04, 0.13, 3.5]} />
          <meshStandardMaterial color="#f5e8bd" metalness={0.5} />
        </mesh>
      ))}
    </group>
  );
}
function JeepneyStopPassengers() {
  const boardingPassenger = useRef(null);
  const exitingPassenger = useRef(null);
  const animation = useRef(0);
  const wasActive = useRef(false);

  useFrame((_, delta) => {
    const active = jeepneyStopState.active;

    if (active && !wasActive.current) {
      animation.current = 0;

      if (boardingPassenger.current) {
        boardingPassenger.current.visible = true;
        boardingPassenger.current.position.set(2.8, 0, 25.5);
      }

      if (exitingPassenger.current) {
        exitingPassenger.current.visible = true;
        exitingPassenger.current.position.set(1.35, 0, 25.5);
      }
    }

    if (active) {
      animation.current += delta;

      if (boardingPassenger.current) {
        if (animation.current < 2) {
          boardingPassenger.current.position.x = THREE.MathUtils.lerp(
            2.8, 1.2, animation.current / 2
          );
        } else {
          boardingPassenger.current.visible = false;
        }
      }

      if (exitingPassenger.current) {
        if (animation.current < 2.2) {
          exitingPassenger.current.position.x = THREE.MathUtils.lerp(
            1.35, 3.2, Math.min(animation.current / 2, 1)
          );
        } else if (animation.current >= 3.5) {
          exitingPassenger.current.visible = false;
        }
      }
    }

    if (!active && wasActive.current) {
      if (boardingPassenger.current) {
        boardingPassenger.current.visible = false;
      }
      if (exitingPassenger.current) {
        exitingPassenger.current.visible = false;
      }
    }

    wasActive.current = active;
  });

  return (
    <group>
      {/* BOARDING PASSENGER */}
      <group ref={boardingPassenger} position={[2.8, 0, 25.5]}>
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[0.48, 0.72, 0.32]} />
          <meshStandardMaterial color="#e85d45" />
        </mesh>
        <mesh position={[0, 1.65, 0]}>
          <sphereGeometry args={[0.23, 16, 16]} />
          <meshStandardMaterial color="#b87950" />
        </mesh>
        <mesh position={[-0.13, 0.48, 0]}>
          <boxGeometry args={[0.17, 0.65, 0.2]} />
          <meshStandardMaterial color="#263b63" />
        </mesh>
        <mesh position={[0.13, 0.48, 0]}>
          <boxGeometry args={[0.17, 0.65, 0.2]} />
          <meshStandardMaterial color="#263b63" />
        </mesh>
      </group>

      {/* ALIGHTING PASSENGER */}
      <group ref={exitingPassenger} position={[1.35, 0, 25.5]}>
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[0.48, 0.72, 0.32]} />
          <meshStandardMaterial color="#399b79" />
        </mesh>
        <mesh position={[0, 1.65, 0]}>
          <sphereGeometry args={[0.23, 16, 16]} />
          <meshStandardMaterial color="#d99b70" />
        </mesh>
        <mesh position={[-0.13, 0.48, 0]}>
          <boxGeometry args={[0.17, 0.65, 0.2]} />
          <meshStandardMaterial color="#30343b" />
        </mesh>
        <mesh position={[0.13, 0.48, 0]}>
          <boxGeometry args={[0.17, 0.65, 0.2]} />
          <meshStandardMaterial color="#30343b" />
        </mesh>
      </group>
    </group>
  );
}

function CrossingPedestrians() {
  const people = useRef([]);
  const leftLegs = useRef([]);
  const rightLegs = useRef([]);
  const leftArms = useRef([]);
  const rightArms = useRef([]);

  useFrame((_, delta) => {
    crossingTrafficState.active = people.current.some(
      person => person &&
        person.position.z >= 12 &&
        person.position.z <= 18
    );
    people.current.forEach((person, i) => {
      if (!person) return;

      const speed = 1.1 + i * 0.2;
      person.position.z += delta * speed;

      if (person.position.z > 21) {
        person.position.z = 10 - i * 2;
      }

      const swing = Math.sin(performance.now() * 0.006 + i * 2) * 0.45;

      if (leftLegs.current[i]) leftLegs.current[i].rotation.x = swing;
      if (rightLegs.current[i]) rightLegs.current[i].rotation.x = -swing;
      if (leftArms.current[i]) leftArms.current[i].rotation.x = -swing * 0.7;
      if (rightArms.current[i]) rightArms.current[i].rotation.x = swing * 0.7;

      person.position.y = Math.abs(Math.sin(performance.now() * 0.009 + i)) * 0.035;
    });
  });

  const shirts = ["#e74c3c", "#2878d0", "#f0b52f"];
  const pants = ["#263b63", "#30343b", "#65452f"];
  const skins = ["#f0bd91", "#d99b70", "#edc49b"];

  return (
    <group>
      {[0, 1, 2].map((i) => (
        <group
          key={i}
          ref={el => people.current[i] = el}
          position={[(i - 1) * 1.35, 0, 10 - i * 2]}
        >
          {/* TORSO */}
          <mesh position={[0, 1.15, 0]}>
            <boxGeometry args={[0.58, 0.75, 0.32]} />
            <meshStandardMaterial color={shirts[i]} />
          </mesh>

          {/* HEAD */}
          <group position={[0, 1.85, 0]}>
            <mesh>
              <boxGeometry args={[0.48, 0.48, 0.45]} />
              <meshStandardMaterial color={skins[i]} />
            </mesh>
            <mesh position={[0, 0.23, 0]}>
              <boxGeometry args={[0.51, 0.12, 0.48]} />
              <meshStandardMaterial color="#38251b" />
            </mesh>

            {/* EYES - FRONT */}
            {[-0.11, 0.11].map((x, j) => (
              <mesh key={j} position={[x, 0.04, 0.235]}>
                <boxGeometry args={[0.055, 0.065, 0.02]} />
                <meshStandardMaterial color="#202020" />
              </mesh>
            ))}

            {/* SMILE */}
            <mesh position={[0, -0.1, 0.24]}>
              <boxGeometry args={[0.12, 0.025, 0.02]} />
              <meshStandardMaterial color="#713b35" />
            </mesh>
          </group>

          {/* ARMS */}
          <group ref={el => leftArms.current[i] = el} position={[-0.36, 1.4, 0]}>
            <mesh position={[0, -0.28, 0]}>
              <boxGeometry args={[0.18, 0.62, 0.22]} />
              <meshStandardMaterial color={shirts[i]} />
            </mesh>
          </group>

          <group ref={el => rightArms.current[i] = el} position={[0.36, 1.4, 0]}>
            <mesh position={[0, -0.28, 0]}>
              <boxGeometry args={[0.18, 0.62, 0.22]} />
              <meshStandardMaterial color={shirts[i]} />
            </mesh>
          </group>

          {/* LEGS */}
          <group ref={el => leftLegs.current[i] = el} position={[-0.15, 0.75, 0]}>
            <mesh position={[0, -0.35, 0]}>
              <boxGeometry args={[0.23, 0.7, 0.25]} />
              <meshStandardMaterial color={pants[i]} />
            </mesh>
          </group>

          <group ref={el => rightLegs.current[i] = el} position={[0.15, 0.75, 0]}>
            <mesh position={[0, -0.35, 0]}>
              <boxGeometry args={[0.23, 0.7, 0.25]} />
              <meshStandardMaterial color={pants[i]} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
function PlayerControls({ onInteract, onNearbyChange }) {
  const { camera } = useThree();
  const nearbyRef = useRef(null);

  useEffect(() => {
    camera.position.set(0, 1.6, -2.8);
    camera.rotation.set(0, Math.PI, 0);

    const handleKeyDown = (event) => {
      if (event.code === "KeyE" && !event.repeat && nearbyRef.current) {
        onInteract(nearbyRef.current);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [camera, onInteract]);

  useFrame(() => {
    const player = camera.position;
    let closestStation = null;
    let closestDistance = 2.8;

    Object.entries(stationPositions).forEach(([name, position]) => {
      const distance = player.distanceTo(new THREE.Vector3(...position));

      if (distance < closestDistance) {
        closestDistance = distance;
        closestStation = name;
      }
    });

    if (nearbyRef.current !== closestStation) {
      nearbyRef.current = closestStation;
      onNearbyChange(closestStation);
    }
  });

  return null;
}


function BurgerArcadePreparation({ activeOrder, onComplete }) {
  const recipes = {
    "Classic Burger": ["bun", "patty", "lettuce", "tomato", "topbun"],
    "Cheeseburger": ["bun", "patty", "cheese", "lettuce", "topbun"],
    "Double Burger": ["bun", "patty", "cheese", "patty", "topbun"]
  };

  const ingredients = [
    { id: "bun", name: "BUN", emoji: "🍞", color: "#d99a48" },
    { id: "patty", name: "BEEF", emoji: "🥩", color: "#a95735" },
    { id: "cheese", name: "CHEESE", emoji: "🧀", color: "#f4c542" },
    { id: "lettuce", name: "LETTUCE", emoji: "🥬", color: "#65ae58" },
    { id: "tomato", name: "TOMATO", emoji: "🍅", color: "#e65b48" }
  ];

  const [layers, setLayers] = useState([]);
  const [coins, setCoins] = useState(0);
  const [combo, setCombo] = useState(0);
  const [seconds, setSeconds] = useState(90);
  const [message, setMessage] = useState("Build the burger in the correct order!");
  const [finished, setFinished] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [shake, setShake] = useState(false);
  const [orderIndex, setOrderIndex] = useState(0);

  const orders = ["Classic Burger", "Cheeseburger", "Double Burger"];
  const orderName = activeOrder?.item || orders[orderIndex % orders.length];
  const recipe = recipes[orderName] || recipes["Classic Burger"];
  const expected = recipe[layers.length];
  const completed = layers.length === recipe.length || finished;
  const progress = (layers.length / recipe.length) * 100;

  useEffect(() => {
    if (completed || seconds <= 0) return;
    const timer = window.setInterval(() => {
      setSeconds(value => Math.max(0, value - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [completed, seconds]);

  useEffect(() => {
    if (!completed || finished) return;
    setFinished(true);
    setCelebrating(true);
    setCoins(value => value + (activeOrder?.price || 150));
    setCombo(value => value + 1);
    setMessage("ORDER COMPLETE! AMAZING WORK!");
    onComplete?.();

    const timeout = window.setTimeout(() => {
      setOrderIndex(value => value + 1);
      setLayers([]);
      setFinished(false);
      setCelebrating(false);
      setSeconds(90);
      setMessage("New customer! Let's cook!");
    }, 2200);

    return () => window.clearTimeout(timeout);
  }, [completed, finished, activeOrder, onComplete]);

  const addLayer = id => {
    if (completed || seconds <= 0) return;

    if (id === "bun" && layers.length === recipe.length - 1) {
      id = "topbun";
    }

    if (id !== expected) {
      setMessage("Oops! Wrong ingredient. -3 seconds!");
      setCombo(0);
      setSeconds(value => Math.max(0, value - 3));
      setShake(true);
      window.setTimeout(() => setShake(false), 350);
      return;
    }

    setLayers(value => [...value, id]);
    setMessage("Perfect! Keep stacking!");
  };

  const ingredient = id => ingredients.find(item => item.id === id);

  return (
    <div className="kraavo-arcade-overlay">
      <div className="kraavo-arcade">
        <header className="ka-header">
          <div className="ka-brand">
            <span className="ka-logo">🍔</span>
            <div>
              <h1>KRAAVO <span>BURGER RUSH</span></h1>
              <small>THE ART OF CRAVING</small>
            </div>
          </div>
          <div className="ka-stats">
            <div className="ka-stat"><small>CASH</small><b>₱{coins}</b></div>
            <div className="ka-stat"><small>COMBO</small><b>🔥 x{combo}</b></div>
            <div className="ka-stat"><small>TIME</small><b>{seconds}s</b></div>
          </div>
        </header>

        <main className="ka-game">
          <section className="ka-kitchen">
            <div className="ka-sky">
              <div className="ka-wall-sign">FRESH • HOT • DELICIOUS</div>
              <div className="ka-customers">
                {["👨🏻‍🍳", "👩🏽‍🍳", "👨🏾‍🍳"].map((worker, index) => (
                  <div className="ka-worker" key={index}>
                    <div className="ka-worker-number">{index + 1} ★</div>
                    <div className="ka-worker-face">{worker}</div>
                    <div className="ka-thought">
                      {index === 0 ? "🍔" : index === 1 ? "⭐" : "😋"}
                    </div>
                  </div>
                ))}
              </div>
              <div className="ka-counter">
                <div className="ka-counter-label">KRAAVO KITCHEN</div>
                <div className="ka-counter-tools">
                  <span>🔥 GRILL</span><span>🚰 SINK</span><span>🔪 BOARD</span>
                </div>
              </div>
            </div>

            <div className="ka-order">
              <div className="ka-order-avatar">🧑🏻</div>
              <div className="ka-order-info">
                <small>NEW CUSTOMER ORDER</small>
                <h2>{orderName}</h2>
                <span>{activeOrder?.customer || "Hungry customer"} wants a delicious burger!</span>
              </div>
              <div className="ka-reward">+₱{activeOrder?.price || 150}</div>
            </div>

            <div className="ka-assembly">
              <div className="ka-assembly-heading">
                <b>🍔 BURGER ASSEMBLY</b>
                <span>{layers.length} / {recipe.length} LAYERS</span>
              </div>
              <div className={`ka-burger-board ${shake ? "ka-shake" : ""}`}
                onDragOver={event => event.preventDefault()}
                onDrop={event => {
                  event.preventDefault();
                  const id = event.dataTransfer.getData("ingredient");
                  if (id) addLayer(id);
                }}>
                {layers.length === 0 && <div className="ka-placeholder">👇 DROP INGREDIENTS HERE</div>}
                <div className="ka-burger-stack">
                  {layers.map((id, index) => (
                    <div className={`ka-layer ka-layer-${id}`} key={index}>
                      {id === "topbun" ? "🍞" : ingredient(id)?.emoji}
                    </div>
                  ))}
                </div>
                {celebrating && <div className="ka-celebration">🏆 PERFECT BURGER!</div>}
              </div>
              <div className="ka-progress"><div style={{ width: `${progress}%` }} /></div>
              <p className="ka-message">{seconds <= 0 ? "TIME'S UP! Restart the order." : message}</p>
              {seconds <= 0 && (
                <button className="ka-retry" onClick={() => {
                  setSeconds(90); setLayers([]); setCombo(0); setMessage("Try again!");
                }}>TRY AGAIN ↻</button>
              )}
            </div>
          </section>

          <aside className="ka-sidebar">
            <div className="ka-side-title">TODAY'S SHIFT <span>DAY 01</span></div>
            <div className="ka-side-card">
              <small>YOUR TARGET</small>
              <h2>₱1,000</h2>
              <div className="ka-target-bar"><i style={{ width: `${Math.min(100, coins / 10)}%` }} /></div>
              <small>₱{coins} earned</small>
            </div>
            <div className="ka-side-card">
              <small>ORDER CHECKLIST</small>
              {recipe.map((id, index) => (
                <div className="ka-check" key={index}>
                  <span>{index < layers.length ? "✅" : "◯"}</span>
                  {id === "topbun" ? "Top Bun" : ingredient(id)?.name}
                </div>
              ))}
            </div>
            <div className="ka-side-tip">
              <span>💡</span>
              <b>CHEF TIP</b>
              <p>Follow the recipe carefully. Wrong ingredients reduce your time!</p>
            </div>
          </aside>
        </main>

        <footer className="ka-footer">
          <div className="ka-crate-heading">
            <b>🧺 INGREDIENT CRATES</b>
            <span>CLICK OR DRAG TO THE BURGER</span>
          </div>
          <div className="ka-crates">
            {ingredients.map(item => (
              <button className="ka-crate" key={item.id}
                draggable={!completed && seconds > 0}
                onDragStart={event => event.dataTransfer.setData("ingredient", item.id)}
                onClick={() => addLayer(item.id)}
                disabled={completed || seconds <= 0}>
                <span className="ka-crate-emoji">{item.emoji}</span>
                <b>{item.name}</b>
                <small>SELECT</small>
              </button>
            ))}
          </div>
        </footer>
      </div>
    </div>
  );
}
function App() {
  const [gameMode, setGameMode] = useState("ARCADE");

  if (gameMode === "ARCADE") {
    return <RestaurantArcade onToggle3DMode={() => setGameMode("3D")} />;
  }

  const [activeStation, setActiveStation] = useState(null);
  const [grillStatus, setGrillStatus] = useState("EMPTY");
  const [grillSeconds, setGrillSeconds] = useState(0);
  const [pattyStock, setPattyStock] = useState(10);
  const [hasCookedPatty, setHasCookedPatty] = useState(false);
  const [nearbyStation, setNearbyStation] = useState(null);
  const [gameTime, setGameTime] = useState({ day: 1, minutes: 480 });

  useEffect(() => {
    const timer = setInterval(() => {
      setGameTime(current => {
        const nextMinutes = current.minutes + 1;
        return nextMinutes >= 1440
          ? { day: current.day + 1, minutes: 0 }
          : { ...current, minutes: nextMinutes };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const gameDate = new Date(2026, 10, gameTime.day);
  const calendarText = gameDate.toLocaleDateString("en-PH", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  const hour = Math.floor(gameTime.minutes / 60) % 12 || 12;
  const minute = String(gameTime.minutes % 60).padStart(2, "0");
  const period = gameTime.minutes >= 720 ? "PM" : "AM";
  const clockText = `${hour}:${minute} ${period}`;

  const [activeOrder, setActiveOrder] = useState(null);

  // 3D Burger Assembly
  const [burgerLayers, setBurgerLayers] = useState([]);
  const [assemblyMessage, setAssemblyMessage] = useState("Start with the bottom bun.");
  const [completedBurger, setCompletedBurger] = useState(false);

  const burgerIngredients = [
    { id: "patty", name: "Beef Patty", emoji: "🥩" },
    { id: "cheese", name: "Cheese", emoji: "🧀" },
    { id: "lettuce", name: "Lettuce", emoji: "🥬" },
    { id: "tomato", name: "Tomato", emoji: "🍅" },
    { id: "onion", name: "Onion", emoji: "🧅" },
    { id: "topbun", name: "Top Bun", emoji: "🍞" }
  ];

  const menuItems = [
    { name: "Classic Burger", price: 150 },
    { name: "Cheeseburger", price: 180 },
    { name: "Double Burger", price: 250 },
    { name: "Fries", price: 90 },
    { name: "Soft Drink", price: 60 }
  ];

  useEffect(() => {
    if (activeOrder) return;

    const timer = setTimeout(() => {
      const item = menuItems[Math.floor(Math.random() * menuItems.length)];

      setActiveOrder({
        id: Date.now(),
        customer: "Customer #" + Math.floor(100 + Math.random() * 900),
        item: item.name,
        price: item.price,
        status: "WAITING"
      });
    }, 5000);

    return () => clearTimeout(timer);
  }, [activeOrder]);
  useEffect(() => {
    if (grillStatus !== "COOKING" && grillStatus !== "COOKED") return;

    const timer = setInterval(() => {
      setGrillSeconds(seconds => seconds + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [grillStatus]);

  useEffect(() => {
    if (grillStatus === "COOKING" && grillSeconds >= 10) {
      setGrillStatus("COOKED");
    }

    if (grillStatus === "COOKED" && grillSeconds >= 18) {
      setGrillStatus("BURNT");
    }
  }, [grillSeconds, grillStatus]);

  const openStation = (station) => {
    setActiveStation(station);
    document.exitPointerLock?.();
  };

  const addPatty = () => {
    if (grillStatus !== "EMPTY" || pattyStock <= 0) return;

    setPattyStock(stock => stock - 1);
    setGrillSeconds(0);
    setGrillStatus("COOKING");
  };

  const collectPatty = () => {
    if (grillStatus !== "COOKED" || hasCookedPatty) return;

    setHasCookedPatty(true);
    setGrillStatus("EMPTY");
    setGrillSeconds(0);
  };

  const discardPatty = () => {
    if (grillStatus !== "BURNT") return;

    setGrillStatus("EMPTY");
    setGrillSeconds(0);
  };

  useEffect(() => {
    const handleStationKeys = (event) => {
      if (activeStation && event.code === "Escape") {
        event.preventDefault();
        event.stopImmediatePropagation();
        setActiveStation(null);
        return;
      }

      if (activeStation === "GRILL" && event.code === "KeyE" && !event.repeat) {
        event.preventDefault();
        event.stopImmediatePropagation();

        if (grillStatus === "EMPTY") addPatty();
        else if (grillStatus === "COOKED") collectPatty();
        else if (grillStatus === "BURNT") discardPatty();
      }
    };

    window.addEventListener("keydown", handleStationKeys, true);
    return () => window.removeEventListener("keydown", handleStationKeys, true);
  }, [activeStation, grillStatus, pattyStock, hasCookedPatty]);
  const progress = Math.min((grillSeconds / 10) * 100, 100);

  return (
    <main className="game fps-game">
      <header className="topbar">
        <div className="logo">🍔 KRAAVO <button style={{ marginLeft: 15, background: "#0984e3", color: "#fff", border: "2px solid #fff", borderRadius: 16, padding: "4px 12px", cursor: "pointer", fontWeight: 900, fontSize: 13 }} onClick={() => setGameMode("ARCADE")}>🕹️ ARCADE RESTAURANT</button></div>
        <div className="stats">
          <span>💰 ₱5,000</span>
          <span>⭐ 0.0</span>
          <span className="time-info">
  <span>📅 {calendarText}</span>
  <span>🕒 {clockText}</span>
  <span>DAY {gameTime.day}</span>
</span>
        </div>
      </header>

      <section className="game-area fps-area">
        <Canvas camera={{ position: [0, 1.6, 3.2], fov: 75 }}>
          <ambientLight intensity={1.5} />
          <directionalLight position={[5, 10, 5]} intensity={2} />
          <Kitchen grillStatus={grillStatus} />
          <ExteriorEnvironment />
          <PlayerControls onInteract={openStation} onNearbyChange={setNearbyStation} />
        </Canvas>

        <div className="fps-crosshair">+</div>
        {nearbyStation && !activeStation && (
          <div className="interaction-prompt">PRESS <strong>E</strong> TO INTERACT — {nearbyStation}</div>
        )}

        <div className="fps-help">
          CLICK TO PLAY · WASD MOVE · SHIFT RUN · E INTERACT · ESC UNLOCK
        </div>

        <div className="order-panel">
  <h2>📋 CUSTOMER ORDER</h2>
  {activeOrder ? (
    <>
      <p><strong>{activeOrder.customer}</strong></p>
      <div className="order-item">{activeOrder.item}</div>
      <h3>₱{activeOrder.price}</h3>
      <span className="order-status">🟡 {activeOrder.status}</span>
    </>
  ) : (
    <>
      <p>No active orders</p>
      <span>Waiting for customers...</span>
    </>
  )}
</div>

        {activeStation && (
          <div className={`station-panel ${activeStation === "PREPARATION" ? "arcade-station-panel" : ""}`}>
            <div className="station-key-hint">PRESS ESC TO CLOSE</div>

            <h2>{stations[activeStation].title}</h2>
            <p>{stations[activeStation].description}</p>

            {activeStation === "GRILL" ? (
              <div className="grill-controls">
                <div className="grill-stock">
                  🥩 Available Patties: <strong>{pattyStock}</strong>
                </div>

                <div className="grill-status">
                  Status: <strong>{grillStatus}</strong>
                </div>

                <div className="progress-container">
                  <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <p className="timer-text">
                  {grillStatus === "COOKING"
                    ? `Cooking... ${grillSeconds}/10 seconds`
                    : grillStatus === "COOKED"
                    ? "Your patty is ready!"
                    : grillStatus === "BURNT"
                    ? "Oh no! Your patty is burnt!"
                    : "Grill is ready."}
                </p>
                <div className="station-key-hint">
                  {grillStatus === "EMPTY"
                    ? pattyStock > 0 ? "PRESS E — ADD PATTY" : "NO PATTIES LEFT"
                    : grillStatus === "COOKING"
                    ? "PLEASE WAIT — COOKING"
                    : grillStatus === "COOKED"
                    ? "PRESS E — COLLECT PATTY"
                    : "PRESS E — DISCARD BURNT PATTY"}
                </div>
              </div>
            ) : activeStation === "PREPARATION" ? (
              <BurgerArcadePreparation
                activeOrder={activeOrder}
                onComplete={() => setActiveOrder(null)}
              />
            ) : (
              <div className="station-items">
                {stations[activeStation].items.map(item => (
                  <div className="station-item" key={item}>{item}</div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;





































