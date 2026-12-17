// Shared shader pieces for the aquarium: light caustics from the rippling surface and the
// blue-green haze of looking through water. Used by tank decor and by fish (uTintOn = 2).
import * as THREE from 'three';

export const AQUA = {
  uAquaTime: { value: 0 },
  uAquaStart: { value: 4 }, // camera distance to the tank, haze starts at the glass
  uAquaColor: { value: new THREE.Color('#1f5f66') },
  uAquaSurf: { value: 1.0 }, // world y of the water surface
};

export const AQUA_PARS = `
uniform float uAquaTime; uniform float uAquaStart; uniform vec3 uAquaColor; uniform float uAquaSurf;
float aquaCaus(vec3 wp) {
  vec2 q = (wp.xz + wp.y * vec2(0.12, 0.28)) * 3.4;
  float t = uAquaTime;
  float c = 0.0;
  for (int i = 0; i < 3; i++) {
    q = vec2(q.x + sin(q.y * 1.3 + t * 0.9 + float(i)), q.y + cos(q.x * 1.1 - t * 0.8 + float(i) * 1.7));
    c += abs(sin(q.x) * sin(q.y));
  }
  return pow(1.0 - c / 3.0, 6.0);
}`;

/** goes after #include <emissivemap_fragment>; needs vAquaW and `normal` */
export const AQUA_EMISSIVE = `
{
  vec3 wn = inverseTransformDirection(normal, viewMatrix);
  float up = clamp(wn.y * 0.6 + 0.5, 0.0, 1.0);
  float dd = max(uAquaSurf - vAquaW.y, 0.0);
  totalEmissiveRadiance += diffuseColor.rgb * aquaCaus(vAquaW) * 1.6 * up * exp(-dd * 0.3);
}`;

/** goes after #include <dithering_fragment> */
export const AQUA_FOG = `
{
  float d = max(length(vAquaW - cameraPosition) - uAquaStart, 0.0);
  float dd = clamp((uAquaSurf - vAquaW.y) / 2.4, 0.0, 1.0);
  gl_FragColor.rgb *= mix(1.0, 0.72, dd);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uAquaColor * mix(1.0, 0.55, dd), (1.0 - exp(-d * 0.42)) * 0.6);
}`;

export function bindAqua(shader) {
  for (const k in AQUA) shader.uniforms[k] = AQUA[k];
}

/**
 * Makes a standard/lambert material behave as if it were inside the tank water.
 * opts.sway: plant waving; opts.glow: fake translucency for leaves.
 */
export function aquaPatch(mat, opts = {}) {
  mat.onBeforeCompile = (sh) => {
    bindAqua(sh);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vAquaW;\nuniform float uAquaTime;' + (opts.sway ? '\nattribute vec2 aSway;' : ''))
      .replace('#include <begin_vertex>', opts.sway ? `vec3 transformed = vec3(position);
         float hh = max(position.y - aSway.x, 0.0);
         float ph = aSway.x * 37.0 + position.x * 0.8 + position.z * 0.6;
         float amp = aSway.y * hh * hh;
         transformed.x += sin(uAquaTime * 1.05 + ph + hh * 2.2) * amp;
         transformed.z += cos(uAquaTime * 0.8 + ph * 1.3 + hh * 1.6) * amp * 0.7;` : '#include <begin_vertex>')
      .replace('#include <project_vertex>', `#include <project_vertex>
        {
          vec4 aw = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            aw = instanceMatrix * aw;
          #endif
          vAquaW = (modelMatrix * aw).xyz;
        }`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vAquaW;' + AQUA_PARS.replace('uniform float uAquaTime;', 'uniform float uAquaTime;'))
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>' + AQUA_EMISSIVE +
        (opts.glow ? `\ntotalEmissiveRadiance += diffuseColor.rgb * ${opts.glow.toFixed(2)} * (0.3 + 0.7 * clamp((vAquaW.y - uAquaSurf + 2.2) / 2.2, 0.0, 1.0));` : ''))
      .replace('#include <dithering_fragment>', '#include <dithering_fragment>' + AQUA_FOG);
  };
  mat.customProgramCacheKey = () => 'aqua' + (opts.sway ? 's' : '') + (opts.glow || 0);
  return mat;
}
