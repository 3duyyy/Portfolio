import { extend, type ThreeElements } from "@react-three/fiber"
import { BufferGeometry, Float32BufferAttribute, Color, type ShaderMaterial } from "three"
import type { Ref } from "react"

// A superellipsoid keeps the highlights smooth as the suit changes from
// rounded panels (exponent < 1) to spherical joints (exponent = 1).
class ShellGeometry extends BufferGeometry {
  constructor(exponent: number, segments: number) {
    super()
    const vertices = []
    const normals = []
    const indices = []
    const power = (n: number, e: number) => Math.sign(n) * Math.pow(Math.abs(n), e)
    const rows = segments / 2
    for (let row = 0; row <= rows; row++) {
      const latitude = (row / rows - 0.5) * Math.PI
      for (let column = 0; column <= segments; column++) {
        const theta = (column / segments) * Math.PI * 2
        const x = Math.cos(latitude) * Math.sin(theta)
        const y = Math.sin(latitude)
        const z = Math.cos(latitude) * Math.cos(theta)
        vertices.push(power(x, exponent), power(y, exponent), power(z, exponent))
        normals.push(power(x, 2 - exponent), power(y, 2 - exponent), power(z, 2 - exponent))
        if (column < segments && row < rows) {
          const a = row * (segments + 1) + column
          const b = a + segments + 1
          indices.push(a, a + 1, b, a + 1, b + 1, b)
        }
      }
    }
    this.setIndex(indices)
    this.setAttribute("position", new Float32BufferAttribute(vertices, 3))
    this.setAttribute("normal", new Float32BufferAttribute(normals, 3))
  }
}

const Shape = extend(ShellGeometry)

const vertexShader = `
  varying vec3 vNormal;
  varying vec3 vPoint;
  varying vec3 vEye;
  void main() {
    vPoint = position;
    vNormal = normalMatrix * normal;
    vec4 view = modelViewMatrix * vec4(position, 1.);
    vEye = -view.xyz;
    gl_Position = projectionMatrix * view;
  }
`

const surface = `
  varying vec3 vNormal;
  varying vec3 vPoint;
  varying vec3 vEye;
  uniform vec3 paint;
  uniform float shadow;
  uniform float shine;

  // Soft rectangular studio lights reflected in the lacquer.
  float panel(vec3 r, vec3 center, vec2 size, float blur) {
    vec2 p = r.xy - center.xy;
    p.y += p.x * center.z;
    vec2 edge = smoothstep(size - blur, size + blur, abs(p));
    return (1. - edge.x) * (1. - edge.y) * smoothstep(-.25, .2, r.z);
  }
  void main() {
    vec3 n = normalize(vNormal);
    vec3 eye = normalize(vEye);
    vec3 r = reflect(-eye, n);
    float rim = pow(1. - max(0., dot(n, eye)), 2.);
    float key = dot(n, normalize(vec3(-.55, .85, .52)));
    float ao = 1. - shadow * smoothstep(.0, 1., vPoint.y);
    vec3 diffuse = mix(vec3(.22, .29, .51), vec3(1., 1., 1.02), smoothstep(-.82, .9, key));
    diffuse += vec3(.01, .29, .56) * pow(max(0., -n.y), 3.);
    vec3 color = paint * diffuse * ao;
    float strip = panel(r, vec3(-.48, .62, -.38), vec2(.32, .11), .085)
                + panel(r, vec3(.81, .17, .45), vec2(.07, .38), .09) * .48;
    color += vec3(.84, .94, 1.) * strip * shine * ao;
    color += vec3(.45, .75, 1.) * pow(max(0., dot(r, normalize(vec3(-.4, .6, .7)))), 9.) * shine * .35;
    color += vec3(.18, .72, 1.) * pow(max(0., dot(n, normalize(vec3(-1., -.32, -.18)))), 5.);
    color += vec3(.42, .27, 1.) * pow(max(0., dot(n, normalize(vec3(.95, .27, -.1)))), 4.);
    color += mix(vec3(.21, .68, 1.), vec3(.67, .74, 1.), n.y * .5 + .5) * rim * .73;
    gl_FragColor = vec4(color, 1.);
  }
`

// Face graphics are drawn in local space, so they wrap with the visor.
const visor = `
  varying vec3 vNormal;
  varying vec3 vPoint;
  varying vec3 vEye;
  uniform float blink;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 eye = normalize(vEye);
    vec3 r = reflect(-eye, n);
    float rim = pow(1. - max(0., dot(n, eye)), 2.);
    vec3 color = vec3(.009, .021, .074) + vec3(.02, .12, .29) * pow(abs(n.y), 3.);
    color += vec3(.13, .39, .78) * rim;
    float softbox = smoothstep(.42, .75, r.y - .18 * r.x) * smoothstep(-.85, -.1, r.z);
    color += mix(vec3(.31, .47, .69), vec3(.08, .14, .27), r.x * .5 + .5) * softbox;
    color += vec3(.35, .65, 1.) * pow(max(0., dot(r, normalize(vec3(.96, .05, -.33)))), 16.) * .42;
    color += vec3(.58, .85, 1.) * pow(max(0., dot(r, normalize(vec3(-.86, .46, .21)))), 48.) * .58;

    vec2 p = vec2(abs(vPoint.x), vPoint.y * .68);
    vec2 d = p - vec2(.36, .025);
    d.y -= clamp(d.y, -.108 * blink, .108 * blink);
    float eyes = length(d) - (.018 + .065 * blink);
    vec2 arc = p - vec2(0., -.067);
    float smile = (arc.x < -1.4 * arc.y ? abs(length(arc) - .15)
                                          : length(arc - vec2(.122, -.087))) - .018;
    float face = min(eyes, smile);
    float aa = max(fwidth(face), .002);
    color += vec3(0., .5, 1.) * exp(-max(face, 0.) * 11.) * .75;
    color = mix(color, vec3(.18, .97, 1.) + vec3(.53, .07, 0.) * (1. - smoothstep(.0, .07, abs(d.x))),
                1. - smoothstep(-aa, aa, face));
    gl_FragColor = vec4(color, 1.);
  }
`

const paints = {
  pearl: "#f3f6ff",
  silver: "#8b9ec4",
  graphite: "#171e39",
  rubber: "#060e22",
  blue: "#215afc",
}

type Props = ThreeElements["mesh"] & {
  paint?: keyof typeof paints
  shape?: number
  detail?: number
  shadow?: number
  shine?: number
  light?: string
  visorRef?: Ref<ShaderMaterial>
}

export default function Shell({
  paint = "pearl", shape = 0.78, detail = 32, shadow = 0, shine = 0.38, light, visorRef, ...props
}: Props) {
  return (
    <mesh {...props}>
      <Shape args={[shape, detail]} />
      {light ? (
        <meshBasicMaterial color={light} toneMapped={false} />
      ) : visorRef ? (
        <shaderMaterial ref={visorRef} vertexShader={vertexShader} fragmentShader={visor} uniforms={{ blink: { value: 1 } }} />
      ) : (
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={surface}
          uniforms={{
            paint: { value: new Color(paints[paint]).convertLinearToSRGB() },
            shadow: { value: shadow },
            shine: { value: shine },
          }}
        />
      )}
    </mesh>
  )
}
