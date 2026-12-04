import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

/**
 * Zerox: the character. Built from layered CSS surfaces inside a 3D stage,
 * so it tilts with the pointer and reacts to what the site is doing.
 * mood: idle | talking | listening | thinking
 */
export default function Zerox({ mood = 'idle', className = '', follow = true }) {
  const px = useMotionValue(0)
  const py = useMotionValue(0)

  const spring = { stiffness: 110, damping: 20, mass: 0.6 }
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-18, 18]), spring)
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), spring)
  const eyeX = useSpring(useTransform(px, [-0.5, 0.5], [-7, 7]), spring)
  const eyeY = useSpring(useTransform(py, [-0.5, 0.5], [-4, 4]), spring)
  const glowX = useSpring(useTransform(px, [-0.5, 0.5], [-30, 30]), spring)

  useEffect(() => {
    if (!follow) return
    const onMove = (e) => {
      px.set(e.clientX / window.innerWidth - 0.5)
      py.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [follow, px, py])

  return (
    <div className={`zerox zerox--${mood} ${className}`} aria-hidden="true">
      <motion.div className="z-glow" style={{ x: glowX }} />
      <div className="z-rings">
        <span className="z-ring z-ring--a" />
        <span className="z-ring z-ring--b" />
        <span className="z-ring z-ring--c" />
      </div>

      <div className="z-stage">
        <motion.div className="z-tilt" style={{ rotateX, rotateY }}>
          <div className="z-float">
            <div className="z-head">
              <div className="z-antenna">
                <span className="z-antenna-stem" />
                <span className="z-antenna-dot" />
              </div>

              <div className="z-shell">
                <div className="z-visor">
                  <motion.div className="z-eyes" style={{ x: eyeX, y: eyeY }}>
                    <span className="z-eye" />
                    <span className="z-eye" />
                  </motion.div>
                  <span className="z-scan" />
                  <span className="z-visor-glare" />
                </div>
                <div className="z-mouth">
                  <span /><span /><span /><span /><span />
                </div>
                <span className="z-ear z-ear--l" />
                <span className="z-ear z-ear--r" />
                <span className="z-shell-gloss" />
              </div>
            </div>

            <div className="z-neck" />

            <div className="z-torso">
              <span className="z-shoulder z-shoulder--l" />
              <span className="z-shoulder z-shoulder--r" />
              <div className="z-core">
                <span className="z-core-letter">Z</span>
                <span className="z-core-ring" />
              </div>
              <span className="z-chest-line" />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="z-shadow" />
      <div className="z-motes">
        {Array.from({ length: 9 }).map((_, i) => (
          <span key={i} style={{ '--i': i }} />
        ))}
      </div>
    </div>
  )
}
