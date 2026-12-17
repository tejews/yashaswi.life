/**
 * GLSL for the Prakāsha Sūtra scene.
 *
 * The thread is a thin ribbon whose shader:
 *  - fades in from the start of the journey (progress-based reveal)
 *  - carries a slow traveling pulse of light
 *  - breathes faintly
 *
 * The terrain uses vertex colors computed on the CPU; these shaders just
 * add distance haze so the world dissolves into the void at its edge.
 */

export const THREAD_VERTEX = /* glsl */ `
  varying float vT;
  varying vec3 vNormal;
  varying vec3 vWorldPos;

  void main() {
    vT = uv.x;
    vNormal = normalize(normalMatrix * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const THREAD_FRAG = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uProgress;      // 0..1 how far the journey has revealed
  uniform vec3  uColorA;       // dawn
  uniform vec3  uColorB;       // ember
  uniform vec3  uColorC;       // thread
  uniform float uOpacity;

  varying float vT;
  varying vec3 vNormal;
  varying vec3 vWorldPos;

  float pulse(float t, float time, float speed) {
    float p = fract(t - time * speed);
    return smoothstep(0.0, 0.18, p) * smoothstep(0.5, 0.32, p);
  }

  void main() {
    // Reveal: the thread only exists up to uProgress along its length.
    float reveal = smoothstep(uProgress + 0.015, uProgress - 0.015, vT);
    if (reveal < 0.001) discard;

    vec3 col = mix(uColorA, uColorB, smoothstep(0.0, 0.55, vT));
    col = mix(col, uColorC, smoothstep(0.55, 1.0, vT));

    // Traveling light pulses — two offset waves.
    float g = pulse(vT, uTime, 0.045) * 0.9
            + pulse(vT + 0.5, uTime, 0.031) * 0.6;

    // Rim / fresnel-ish softening so the ribbon reads as light, not ribbon.
    float fres = 1.0 - abs(dot(normalize(vNormal), normalize(vWorldPos - cameraPosition)));
    col += g * (0.9 + 0.7 * fres);
    col *= 0.55 + 0.45 * fres;

    // The very tip is brightest — the head of the journey.
    float head = smoothstep(0.12, 0.0, abs(vT - uProgress));
    col += head * uColorC * 1.6;

    float breathe = 0.92 + 0.08 * sin(uTime * 0.7);
    gl_FragColor = vec4(col * breathe, uOpacity * (0.75 + 0.25 * fres) * reveal);
  }
`;

export const PARTICLES_VERTEX = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uProgress;
  uniform float uPixelRatio;

  attribute float aT;      // position along the thread
  attribute float aSeed;   // per-particle randomness

  varying float vFade;

  void main() {
    vec3 pos = position;
    // Drift perpendicular to the path, slowly, seeded per particle.
    float w = sin(uTime * (0.2 + aSeed * 0.3) + aSeed * 6.2831) * 0.35;
    pos.y += w * (0.4 + aSeed * 0.8);
    pos.x += cos(uTime * (0.15 + aSeed * 0.2) + aSeed * 9.4) * 0.25;

    vFade = smoothstep(uProgress + 0.03, uProgress - 0.05, aT);
    vFade *= 0.35 + 0.65 * sin(uTime * (0.5 + aSeed) + aSeed * 20.0) * 0.5 + 0.5;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = (2.0 + aSeed * 4.0) * uPixelRatio * (34.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

export const PARTICLES_FRAG = /* glsl */ `
  precision highp float;

  uniform vec3 uColor;
  varying float vFade;

  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float dist = length(d);
    float alpha = smoothstep(0.5, 0.05, dist) * vFade;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(uColor, alpha);
  }
`;
