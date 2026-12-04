// ─────────────────────────────────────────────────────────────────────────────
// YOUR OUTPUT in the Meta-vation Commons.           Copy this folder, rename it
// to your group number (03, 07, ...), and change what is below.
//
// The deal:  ONE number from your microcontroller drives ONE thing you can see.
//
// The world calls make() once. It hands you:
//   THREE   the three.js library
//   anchor  an empty group standing at your station in the building. Add your
//           things to it. y = 0 is the floor. Units are FEET.
//           Stay inside 12 x 12 feet on the floor and 14 feet tall;
//           anything outside that space is simply not drawn.
//   hue     your group's one colour, 0 to 360 (set it in group.json)
//   color   (optional helper) color(60) gives your hue at 60% lightness;
//           color(60, 40) gives it at 40% saturation too.
//
// Then, every frame, the world calls update() with:
//   value   YOUR NUMBER, always between 0 and 1
//   dt      seconds since the last frame (multiply speeds by this)
//   time    seconds since the page opened
//
// THE ROOM IS DARK. Three things follow from that:
//
// 1. You do not add a light. The world already throws a warm white light from
//    your station onto the floor and walls, as bright as your number. A sharp
//    rise sends one ring of light across the floor so the room notices.
//    (Only if you want to: anchor.userData.light = 0..1 sets that brightness
//    yourself, anchor.userData.lightY = feet sets how high the light hangs.)
//
// 2. At value 0 your piece should be ASLEEP: still there, but dark and quiet.
//
// 3. FADING MEANS OPACITY, NEVER A DARKER COLOUR. A dark colour is not "off":
//    it shows up as a black shape against a lit floor. To fade something, make
//    it see-through:   material.transparent = true;  material.opacity = value;
//    or make it add light instead of covering what is behind it:
//                      material.blending = THREE.AdditiveBlending;
//
// Any material works. MeshBasicMaterial glows on its own; if you use a lit one
// (MeshStandardMaterial) the world makes it glow in its own colour for you.
// Make colours with an hsl() string, as below, or with the color() helper.
//
// If your file has a mistake, only your piece switches off and a small grey
// marker stands in its place. Everyone else keeps running. Fix the file, then
// click your marker or your row in the list: it loads again, no page reload.
// That works for this file only. After a change to group.json, reload the page.
// Do not add three.js lights: the world throws your light for you, and it switches off any light a piece adds.
// ─────────────────────────────────────────────────────────────────────────────

export function make({ THREE, anchor, hue }) {

  // 1. Your colour: your hue, 90% saturation, 60% lightness.
  const color = new THREE.Color(`hsl(${hue}, 90%, 60%)`);

  // 2. Your one object. A stylized ear, about 3 feet wide and 4 feet tall.
  const earShape = new THREE.Shape();
  earShape.moveTo(0, 0);
  earShape.bezierCurveTo(-0.15, 0.75, -0.05, 1.55, 0.25, 2.2);
  earShape.bezierCurveTo(0.6, 3, 1.1, 3.65, 1.75, 3.75);
  earShape.bezierCurveTo(2.55, 3.85, 3, 3.1, 2.8, 2.35);
  earShape.bezierCurveTo(2.7, 1.9, 2.25, 1.65, 2.15, 1.15);
  earShape.bezierCurveTo(2.05, 0.55, 1.25, 0.05, 0, 0);

  const earMaterial = new THREE.MeshStandardMaterial({ color, roughness: 0.72, transparent: true });
  const ear = new THREE.Mesh(new THREE.ExtrudeGeometry(earShape, {
    depth: 0.25,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.08,
    bevelThickness: 0.08
  }), earMaterial);
  ear.position.set(-1.4, 0.4, 0);
  anchor.add(ear);

  const innerShape = new THREE.Shape();
  innerShape.moveTo(0.55, 0.55);
  innerShape.bezierCurveTo(0.45, 1.05, 0.75, 1.3, 1.25, 1.55);
  innerShape.bezierCurveTo(1.55, 1.7, 1.78, 1.98, 1.72, 2.35);
  innerShape.bezierCurveTo(2.18, 2.1, 2.32, 1.7, 2.08, 1.25);
  innerShape.bezierCurveTo(1.9, 0.85, 1.75, 0.45, 1.25, 0.35);
  innerShape.bezierCurveTo(0.95, 0.3, 0.7, 0.4, 0.55, 0.55);
  const innerEar = new THREE.Mesh(
    new THREE.ShapeGeometry(innerShape),
    new THREE.MeshStandardMaterial({ color: new THREE.Color(`hsl(${hue}, 70%, 32%)`), side: THREE.DoubleSide })
  );
  innerEar.position.set(-1.4, 0.4, 0.34);
  anchor.add(innerEar);

  const glowMaterial = new THREE.MeshBasicMaterial({
    color: 0x168cff,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const glow = new THREE.Mesh(new THREE.CircleGeometry(1, 48), glowMaterial);
  glow.position.set(0, 2.3, -0.12);
  anchor.add(glow);

  const blueFlashMaterial = new THREE.MeshBasicMaterial({
    color: 0x168cff,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const blueFlashGeometry = new THREE.RingGeometry(0.78, 1, 48);
  const blueFlash = new THREE.Mesh(blueFlashGeometry, blueFlashMaterial);
  blueFlash.position.set(0, 2.3, 0.45);
  anchor.add(blueFlash);
  const blueFlashBack = new THREE.Mesh(blueFlashGeometry, blueFlashMaterial);
  blueFlashBack.position.set(0, 2.3, -0.2);
  anchor.add(blueFlashBack);

  const redFlashMaterial = new THREE.MeshBasicMaterial({
    color: 0xff2448,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const redFlashGeometry = new THREE.RingGeometry(0.78, 1, 48);
  const redFlash = new THREE.Mesh(redFlashGeometry, redFlashMaterial);
  redFlash.position.set(0, 2.3, 0.46);
  anchor.add(redFlash);
  const redFlashBack = new THREE.Mesh(redFlashGeometry, redFlashMaterial);
  redFlashBack.position.set(0, 2.3, -0.21);
  anchor.add(redFlashBack);

  return {
    update(value, dt, time) {

      // ▼▼▼ THIS IS THE LINE. This is where your number meets the room. ▼▼▼
      const blueStrength = Math.max(0, Math.min(1, (value - 0.3) / 0.5));
      // ▲▲▲ Blue begins at 0.3 and reaches full strength at 0.8. ▲▲▲

      earMaterial.opacity = 0.25 + 0.75 * value;   // asleep at 0: faint, not dark
      glowMaterial.opacity = value >= 0.3 ? 0.35 + blueStrength * 0.65 : 0;
      glow.scale.set(1.1 + blueStrength * 0.55, 1.4 + blueStrength * 0.55, 1);

      const flashing = value >= 0.8;
      const bluePulse = 0.5 + 0.5 * Math.sin(time * 14);
      const redPulse = 0.5 + 0.5 * Math.sin(time * 14 + Math.PI);
      blueFlashMaterial.opacity = flashing ? 0.75 * bluePulse : 0;
      redFlashMaterial.opacity = flashing ? 0.75 * redPulse : 0;
      blueFlash.scale.set(1.1 + bluePulse * 0.8, 1.4 + bluePulse * 0.8, 1);
      blueFlashBack.scale.set(1.1 + bluePulse * 0.8, 1.4 + bluePulse * 0.8, 1);
      redFlash.scale.set(1.1 + redPulse * 0.8, 1.4 + redPulse * 0.8, 1);
      redFlashBack.scale.set(1.1 + redPulse * 0.8, 1.4 + redPulse * 0.8, 1);

      // Other things one number can be:
      //   box.rotation.y += value * 4 * dt;                 a spin
      //   box.scale.setScalar(0.5 + value * 4);             a size
      //   material.color.set(`hsl(${hue}, ${Math.round(value * 100)}%, 55%)`);   a colour's depth
      //   box.position.y = 1 + value * 10;                  a rise
    },

    // Optional. Called if your piece is switched off, so you can stop timers or sounds.
    dispose() {}
  };
}

// group.json sits next to this file:
//   "place"   one station name from world/stations.json (two groups cannot share one)
//   "facing"  degrees your piece is turned: 0 faces north, 90 east, 180 south, 270 west
//   "hue"     0 to 360
