// Piezas de movimiento que se repiten en el sitio. Todas respetan "reducir movimiento"
// a través de MotionConfig (main.jsx) o de useReducedMotion donde hay bucles propios.
import { useEffect, useRef, useState } from "react";
import {
  animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring,
  useTransform, useVelocity, useAnimationFrame, wrap,
} from "motion/react";

export const EASE = [0.2, 0.7, 0.2, 1];

/** Sube y aparece al entrar en pantalla. */
export function Sube({ as = "div", delay = 0, y = 28, children, ...resto }) {
  const M = motion[as];
  return (
    <M initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }} {...resto}>
      {children}
    </M>
  );
}

/** Texto que entra letra por letra desde abajo, como si saliera de una ranura. */
export function Letras({ texto, delay = 0, paso = 0.035, className, enVista = false }) {
  const props = enVista
    ? { initial: "oculto", whileInView: "visible", viewport: { once: true, margin: "0px 0px -10% 0px" } }
    : { initial: "oculto", animate: "visible" };
  return (
    <motion.span className={className} aria-hidden="true" style={{ display: "inline-block", whiteSpace: "nowrap" }} {...props}
      transition={{ staggerChildren: paso, delayChildren: delay }}>
      {[...texto].map((c, i) => (
        <span key={i} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top" }}>
          <motion.span style={{ display: "inline-block", whiteSpace: "pre" }}
            variants={{ oculto: { y: "105%" }, visible: { y: 0, transition: { duration: 0.9, ease: EASE } } }}>
            {c}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Palabras que aparecen una tras otra. */
export function Palabras({ texto, className, delay = 0 }) {
  return (
    <motion.p className={className} initial="oculto" whileInView="visible" viewport={{ once: true }}
      transition={{ staggerChildren: 0.025, delayChildren: delay }}>
      {texto.split(" ").map((p, i) => (
        <motion.span key={i} style={{ display: "inline-block", marginRight: "0.28em" }}
          variants={{ oculto: { opacity: 0, y: 12, filter: "blur(6px)" }, visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: EASE } } }}>
          {p}
        </motion.span>
      ))}
    </motion.p>
  );
}

/** Número que cuenta desde cero cuando se ve. */
export function Cuenta({ hasta, duracion = 1.6 }) {
  const ref = useRef(null);
  const visto = useInView(ref, { once: true });
  const [valor, setValor] = useState(0);
  const reducir = useReducedMotion();
  useEffect(() => {
    if (!visto) return;
    if (reducir) { setValor(hasta); return; }
    const control = animate(0, hasta, { duration: duracion, ease: EASE, onUpdate: (v) => setValor(Math.round(v)) });
    return () => control.stop();
  }, [visto, hasta, duracion, reducir]);
  return <span ref={ref}>{valor.toLocaleString("es-CO")}</span>;
}

/** Enlace o botón que se deja atraer un poco por el puntero. */
export function Magnetico({ as = "a", fuerza = 0.35, children, ...resto }) {
  const x = useSpring(0, { stiffness: 250, damping: 18 });
  const y = useSpring(0, { stiffness: 250, damping: 18 });
  const M = motion[as];
  const mover = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * fuerza);
    y.set((e.clientY - r.top - r.height / 2) * fuerza);
  };
  const soltar = () => { x.set(0); y.set(0); };
  return (
    <M style={{ x, y }} onPointerMove={mover} onPointerLeave={soltar} whileTap={{ scale: 0.96 }} {...resto}>
      {children}
    </M>
  );
}

/** Imagen que se inclina hacia el puntero. */
export function Inclina({ children, className, max = 8 }) {
  const rx = useSpring(0, { stiffness: 150, damping: 15 });
  const ry = useSpring(0, { stiffness: 150, damping: 15 });
  const mover = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2);
  };
  return (
    <motion.div className={className} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={mover} onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      {children}
    </motion.div>
  );
}

/** Franja que corre sola y acelera con la velocidad del scroll, en la dirección en que se baja. */
export function Franja({ items, velocidadBase = 40, className }) {
  const reducir = useReducedMotion();
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [-2000, 0, 2000], [-4, 1, 4], { clamp: false });
  const dir = useRef(1);
  useAnimationFrame((_, delta) => {
    if (reducir) return;
    const f = factor.get();
    if (f < 0) dir.current = -1; else if (f > 0) dir.current = 1;
    x.set(x.get() - dir.current * velocidadBase * (delta / 1000) * Math.max(1, Math.abs(f)));
  });
  const pos = useTransform(x, (v) => `${wrap(-25, 0, v / 20)}%`);
  const fila = items.map((t, i) => <span key={i}>{t}<i aria-hidden="true" /></span>);
  return (
    <div className={className} aria-label={items.join(", ")} role="marquee">
      <motion.div className="franja__pista" style={{ x: pos }} aria-hidden="true">
        {fila}{fila}{fila}{fila}
      </motion.div>
    </div>
  );
}

/** Barra fina arriba que muestra cuánto se ha leído. */
export function Progreso() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div className="progreso" style={{ scaleX }} aria-hidden="true" />;
}

/** Bloque de código que se escribe línea por línea. */
export function Codigo({ texto }) {
  const lineas = texto.split("\n");
  return (
    <motion.pre initial="oculto" whileInView="visible" viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ staggerChildren: 0.12 }}>
      <code>
        {lineas.map((l, i) => (
          <motion.span key={i} style={{ display: "block" }}
            variants={{ oculto: { opacity: 0, clipPath: "inset(0 100% 0 0)" }, visible: { opacity: 1, clipPath: "inset(0 0% 0 0)", transition: { duration: 0.5, ease: "linear" } } }}>
            {l || " "}
          </motion.span>
        ))}
      </code>
    </motion.pre>
  );
}
