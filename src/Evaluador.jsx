// Una muestra del motor de reglas de Retorna: el visitante arma la solicitud y ve la traza.
// Mismas reglas, mismo orden y mismo corte en la primera que falla que el backend
// (co.retorna.cambios.domain.reglas), reducidas a las que se pueden mover aquí.
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "./anim.jsx";

const REGLAS = [
  { id: "R08", texto: "Promocional: solo procede por garantía", falla: (s) => s.promocional && !s.garantia },
  { id: "R01", texto: "Ventana de 30 días desde la entrega", falla: (s) => !s.garantia && s.dias > 30 },
  { id: "R04", texto: "La prenda debe estar sin uso", falla: (s) => !s.sinUso },
  { id: "R05", texto: "Conserva la etiqueta original", falla: (s) => !s.etiqueta },
  { id: "R06", texto: "Presenta factura o certificado", falla: (s) => !s.factura },
];

export function Evaluador() {
  const [s, setS] = useState({ dias: 12, sinUso: true, etiqueta: true, factura: true, promocional: false, garantia: false });
  const cambiar = (k) => (e) => setS((v) => ({ ...v, [k]: e.target.type === "checkbox" ? e.target.checked : Number(e.target.value) }));
  const corte = REGLAS.findIndex((r) => r.falla(s));
  const evaluadas = corte === -1 ? REGLAS : REGLAS.slice(0, corte + 1);
  const clave = JSON.stringify(s);

  return (
    <div className="evaluador">
      <h3>Prueba el motor</h3>
      <div className="evaluador__controles">
        <label className="evaluador__dias">
          <span>Días desde la entrega: <strong>{s.dias}</strong></span>
          <input type="range" min="1" max="60" value={s.dias} onChange={cambiar("dias")} />
        </label>
        {[["sinUso", "Sin uso"], ["etiqueta", "Con etiqueta"], ["factura", "Con factura"], ["promocional", "Es promocional"], ["garantia", "Es por garantía"]].map(([k, t]) => (
          <label key={k} className="evaluador__opcion">
            <input type="checkbox" checked={s[k]} onChange={cambiar(k)} />
            <span>{t}</span>
          </label>
        ))}
      </div>
      <ol className="evaluador__traza" aria-live="polite">
        <AnimatePresence mode="popLayout">
          {evaluadas.map((r, i) => {
            const ok = i !== corte;
            return (
              <motion.li key={`${clave}-${r.id}`} className={ok ? "ok" : "falla"} layout
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE, delay: i * 0.12 }}>
                <span className="evaluador__marca"><span className="visualmente-oculto">{ok ? "Cumple" : "No cumple"}</span></span>
                <span className="evaluador__id">{r.id}</span>
                <span>{r.texto}</span>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ol>
      <motion.p key={clave} className={`evaluador__veredicto ${corte === -1 ? "ok" : "falla"}`}
        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: EASE, delay: evaluadas.length * 0.12 }}>
        {corte === -1 ? "Aprobada: primer cambio sin costo de envío" : `Rechazada por ${REGLAS[corte].id}. El motor se detiene aquí y guarda el motivo.`}
      </motion.p>
    </div>
  );
}
