'use client'
import { useEffect, useRef, type RefObject } from 'react'

/**
 * A very slight, live ripple for the rendered still-water pictures.
 *
 * Sits exactly over the <img> it is given and redraws only the water: each
 * pixel is traced back to its spot on the water through the camera the picture
 * was rendered with, so the swell shrinks towards the horizon and rings spread
 * from the cans. The cans are cut out (see the *-cans.webp masks), so their
 * print stays as sharp as the picture underneath.
 *
 * Purely decorative: without WebGL, or with reduced motion, the picture is
 * simply still. Draws only while on screen.
 */
export type WaterScene = {
  /** Can cut-out, same framing as the picture */
  mask: string
  /**
   * Render camera: elevation in degrees, distance, target (y, z), lens, vertical shift.
   * `ortho` is the width of a flat (orthographic) view instead of a lens.
   */
  camera: { el: number; d: number; ty: number; tz: number; lens?: number; ortho?: number; shift: number; fit: 'w' | 'h' }
  /** Where the cans touch the water, and how strongly each one sends out rings */
  cans: [x: number, y: number, strength: number][]
  /** Overall movement, and how much passing crests catch the light */
  swell: number
  glint: number
}

const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'
const FRAG = `precision highp float;
varying vec2 v;
uniform sampler2D img,cut;
uniform float t,aspect,shift,k,fitH,ortho,swell,glint,ease;
uniform vec3 eye,fwd,up,cans[4];
vec2 toUv(vec3 q){
  vec3 r=q-eye; float z=ortho>.5?1.:dot(r,fwd);
  vec2 s=vec2(r.x,dot(r,up))/z/k;
  s=fitH>.5?vec2(s.x/aspect,s.y-shift):vec2(s.x,(s.y-shift)*aspect);
  return vec2(s.x+.5,.5-s.y);
}
void main(){
  vec2 s=vec2(v.x-.5,.5-v.y);
  s=fitH>.5?vec2(s.x*aspect,s.y+shift):vec2(s.x,s.y/aspect+shift);
  vec3 off=vec3(1.,0.,0.)*s.x*k+up*s.y*k;
  vec3 from=ortho>.5?eye+off:eye;
  vec3 ray=ortho>.5?fwd:normalize(fwd+off);
  vec2 c=texture2D(cut,v).rg;
  float water=(1.-c.r)*smoothstep(.004,.03,-ray.z);
  if(water<=0.){gl_FragColor=vec4(0.);return;}
  vec3 g=from+ray*(from.z/-ray.z);
  float far=ortho>.5?1.:1./(1.+pow(length(g-eye)/70.,2.));
  // long, slow swell: four crossing waves
  vec2 w=vec2(0.);
  w+=vec2(.8,.6)*sin(dot(g.xy,vec2(.8,.6))*.55+t*.62);
  w+=vec2(-.6,.8)*sin(dot(g.xy,vec2(-.6,.8))*.83-t*.74+1.7)*.8;
  w+=vec2(.28,.96)*sin(dot(g.xy,vec2(.28,.96))*1.37+t*.95+.6)*.55;
  w+=vec2(-.95,.3)*sin(dot(g.xy,vec2(-.95,.3))*1.9-t*1.1+3.1)*.35;
  w*=.5;
  // rings leaving each can
  for(int i=0;i<4;i++){
    vec2 r=g.xy-cans[i].xy; float e=max(length(r)-3.3,0.);
    w+=normalize(r+1e-4)*sin(e*2.1-t*1.25)*exp(-e*.16)*cans[i].z;
  }
  float a=ease*far*(1.-c.g);
  vec2 q=toUv(vec3(g.xy+w*swell*a,0.));
  // never pull a can into the water
  q=mix(q,v,smoothstep(0.,.5,texture2D(cut,q).r));
  vec3 col=texture2D(img,q).rgb*(1.+glint*a*w.y);
  gl_FragColor=vec4(col,1.)*water;
}`

/** Seconds for the movement to swell up from the still picture */
const EASE_IN = 2.5
const FRAME = 1000 / 40

function load(src: string) {
  const im = new Image()
  im.src = src
  return im.decode().then(() => im)
}

function start(canvas: HTMLCanvasElement, picture: HTMLImageElement, mask: HTMLImageElement, scene: WaterScene) {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'low-power' })
  if (!gl) return null
  const prog = gl.createProgram()!
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const sh = gl.createShader(type)!
    gl.shaderSource(sh, src)
    gl.compileShader(sh)
    gl.attachShader(prog, sh)
  }
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0)
  ;[picture, mask].forEach((im, i) => {
    gl.activeTexture(gl.TEXTURE0 + i)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im)
    for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, val)
  })
  const u = (n: string) => gl.getUniformLocation(prog, n)
  const { el, d, ty, tz, lens = 50, ortho, shift, fit } = scene.camera
  const e = (el * Math.PI) / 180
  gl.uniform1i(u('img'), 0)
  gl.uniform1i(u('cut'), 1)
  gl.uniform1f(u('aspect'), picture.naturalWidth / picture.naturalHeight)
  gl.uniform1f(u('shift'), shift)
  gl.uniform1f(u('k'), ortho ?? 36 / lens)
  gl.uniform1f(u('ortho'), ortho ? 1 : 0)
  gl.uniform1f(u('fitH'), fit === 'h' ? 1 : 0)
  gl.uniform1f(u('swell'), scene.swell)
  gl.uniform1f(u('glint'), scene.glint)
  gl.uniform3f(u('eye'), 0, ty - d * Math.cos(e), tz + d * Math.sin(e))
  gl.uniform3f(u('fwd'), 0, Math.cos(e), -Math.sin(e))
  gl.uniform3f(u('up'), 0, Math.sin(e), Math.cos(e))
  const cans = new Float32Array(12)
  scene.cans.forEach((c, i) => cans.set(c, i * 3))
  gl.uniform3fv(u('cans'), cans)
  const ut = u('t')
  const ue = u('ease')

  return {
    resize() {
      // Same shape as the picture, so object-fit lines the two up; never larger than needed
      const box = canvas.getBoundingClientRect()
      const fill = Math.max(box.width / picture.naturalWidth, box.height / picture.naturalHeight)
      const scale = Math.min(1, fill * Math.min(window.devicePixelRatio || 1, 2))
      canvas.width = Math.max(1, Math.round(picture.naturalWidth * scale))
      canvas.height = Math.max(1, Math.round(picture.naturalHeight * scale))
      gl.viewport(0, 0, canvas.width, canvas.height)
    },
    draw(s: number) {
      const x = Math.min(s / EASE_IN, 1)
      // A picture much taller than the screen: draw only the part in view, plus a margin for scrolling
      const box = canvas.getBoundingClientRect()
      if (box.height > window.innerHeight * 1.5) {
        const px = canvas.height / box.height
        const top = Math.max(0, -box.top - 200)
        const bottom = Math.min(box.height, window.innerHeight - box.top + 200)
        if (bottom <= top) return
        gl.enable(gl.SCISSOR_TEST)
        gl.scissor(0, Math.floor((box.height - bottom) * px), canvas.width, Math.ceil((bottom - top) * px))
      } else gl.disable(gl.SCISSOR_TEST)
      gl.uniform1f(ut, s)
      gl.uniform1f(ue, x * x * (3 - 2 * x))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    stop() {
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}

type Props = {
  img: RefObject<HTMLImageElement | null>
  wide: WaterScene
  /** Scene for the upright version of the picture, and the media query that shows it */
  tall?: WaterScene
  tallWhen?: string
  /** Same object-fit classes as the picture */
  className?: string
}

export default function WaterRipple({ img, wide, tall, tallWhen = '(max-width: 767px)', className = '' }: Props) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const box = host.current
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const upright = window.matchMedia(tallWhen)
    if (!box) return
    let clean = () => {}

    const setup = () => {
      clean()
      clean = () => {}
      if (still.matches) return
      const scene = tall && upright.matches ? tall : wide
      let dead = false
      let raf = 0
      let last = 0
      let clock = 0
      let water: ReturnType<typeof start> = null
      let canvas: HTMLCanvasElement | null = null
      let asked = false

      const tick = (now: number) => {
        raf = requestAnimationFrame(tick)
        if (now - last < FRAME - 2) return
        clock += Math.min((now - last) / 1000, 0.1)
        last = now
        water?.draw(clock)
      }
      const pause = () => {
        cancelAnimationFrame(raf)
        raf = 0
      }
      const begin = async () => {
        const picture = img.current
        if (!picture) return
        try {
          const [mask] = await Promise.all([load(scene.mask), picture.decode()])
          if (dead) return
          canvas = document.createElement('canvas')
          canvas.className = `absolute inset-0 h-full w-full ${className}`
          box.appendChild(canvas)
          water = start(canvas, picture, mask, scene)
          if (!water) return canvas.remove()
          canvas.addEventListener('webglcontextlost', () => { pause(); canvas?.remove(); water = null })
          water.resize()
          water.draw(0)
          if (seen) play()
        } catch {
          // The still picture is already there
        }
      }
      const play = () => {
        if (raf || !water) return
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
      let seen = false
      const io = new IntersectionObserver(([entry]) => {
        seen = entry.isIntersecting
        if (!seen) return pause()
        if (!asked) { asked = true; begin() }
        play()
      })
      io.observe(box)
      const ro = new ResizeObserver(() => { water?.resize(); water?.draw(clock) })
      ro.observe(box)

      clean = () => {
        dead = true
        pause()
        io.disconnect()
        ro.disconnect()
        water?.stop()
        canvas?.remove()
      }
    }

    setup()
    still.addEventListener('change', setup)
    upright.addEventListener('change', setup)
    return () => {
      clean()
      still.removeEventListener('change', setup)
      upright.removeEventListener('change', setup)
    }
  }, [img, wide, tall, tallWhen, className])

  return <div ref={host} aria-hidden="true" className="pointer-events-none absolute inset-0" />
}
