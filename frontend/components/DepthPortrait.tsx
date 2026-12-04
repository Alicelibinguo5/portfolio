'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

// A photo that turns in 3D. A WebGL shader shifts each pixel by its depth
// (from a depth map made once with Depth Anything V2), so near parts such as the
// nose move more than far parts as the mouse moves. When the mouse is still,
// the face sways gently. The plain image shows until WebGL is ready, and stays
// if WebGL is not available or the visitor prefers reduced motion.
type Props = {
  src: string
  depthSrc: string
  alt: string
  width: number
  height: number
  className?: string
}

const STRENGTH = 0.028 // max shift, as a fraction of the image
const FOCUS = 0.45 // depth that stays still; nearer moves with the mouse, farther moves against it

const VERT = `
attribute vec2 p;
varying vec2 uv;
void main() {
  uv = vec2((p.x + 1.0) * 0.5, 1.0 - (p.y + 1.0) * 0.5);
  gl_Position = vec4(p, 0.0, 1.0);
}`

const FRAG = `
precision mediump float;
uniform sampler2D img;
uniform sampler2D dep;
uniform vec2 m;
varying vec2 uv;
void main() {
  vec2 off = vec2(0.0);
  // a few fixed-point steps so the shift uses the depth at the shifted spot
  for (int i = 0; i < 4; i++) {
    float d = texture2D(dep, uv + off).r;
    off = m * (d - ${FOCUS.toFixed(2)}) * ${STRENGTH.toFixed(3)};
  }
  vec4 c = texture2D(img, uv + off);
  // trim the soft edge: the cutout was made on a light background and leaves a pale halo on dark pages
  gl_FragColor = c * smoothstep(0.55, 0.95, c.a);
}`

function loadImage(url: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const im = new window.Image()
    im.onload = () => resolve(im)
    im.onerror = reject
    im.src = url
  })
}

export default function DepthPortrait({ src, depthSrc, alt, width, height, className = '' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const inner = innerRef.current
    if (!canvas || !inner) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true })
    if (!gl) return

    let disposed = false
    let raf = 0
    let visible = true
    const base = process.env.NEXT_PUBLIC_BASE_PATH || ''

    const compile = (type: number, code: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, code)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const texture = (unit: number, im: HTMLImageElement, name: string) => {
      const t = gl.createTexture()
      gl.activeTexture(gl.TEXTURE0 + unit)
      gl.bindTexture(gl.TEXTURE_2D, t)
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.uniform1i(gl.getUniformLocation(prog, name), unit)
    }
    const uM = gl.getUniformLocation(prog, 'm')

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(canvas.clientWidth * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
      gl.viewport(0, 0, canvas.width, canvas.height)
    }

    // pointer target and eased current value, both in [-1, 1]
    const target = { x: 0, y: 0 }
    const cur = { x: 0, y: 0 }
    let lastMove = -Infinity
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      target.x = (e.clientX / window.innerWidth) * 2 - 1
      target.y = (e.clientY / window.innerHeight) * 2 - 1
      lastMove = performance.now()
    }

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame)
      if (!visible) return
      if (t - lastMove > 2500) {
        // idle sway
        target.x = Math.sin(t / 2600) * 0.55
        target.y = Math.sin(t / 3700) * 0.25
      }
      cur.x += (target.x - cur.x) * 0.06
      cur.y += (target.y - cur.y) * 0.06
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(uM, -cur.x, -cur.y)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      inner.style.transform = `rotateY(${(cur.x * 5).toFixed(2)}deg) rotateX(${(-cur.y * 3).toFixed(2)}deg)`
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(canvas)

    Promise.all([loadImage(base + src), loadImage(base + depthSrc)])
      .then(([im, dm]) => {
        if (disposed) return
        texture(0, im, 'img')
        texture(1, dm, 'dep')
        resize()
        window.addEventListener('resize', resize)
        window.addEventListener('pointermove', onPointer, { passive: true })
        raf = requestAnimationFrame(frame)
        setReady(true)
      })
      .catch(() => {})

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointer)
    }
  }, [src, depthSrc])

  return (
    <div className={className} style={{ aspectRatio: `${width} / ${height}` }}>
      <div ref={innerRef} className="depth-portrait-inner">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority
          className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${ready ? 'opacity-0' : 'opacity-100'}`}
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>
    </div>
  )
}
