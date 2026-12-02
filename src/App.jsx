import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { Codigo, Cuenta, EASE, Franja, Inclina, Letras, Magnetico, Palabras, Progreso, Sube } from "./anim.jsx";
import { Evaluador } from "./Evaluador.jsx";

const GITHUB = "https://github.com/JosephParedesk";
const LINKEDIN = "https://www.linkedin.com/in/joseph-paredes-4118783b2/";
const CORREO = "alejitoparedes2006@gmail.com";
const DEMOS = {
  retorna: "https://retorna-joseph.vercel.app",
  kontia: "https://kontia-joseph.vercel.app/login",
  surco: "https://surco-joseph.vercel.app",
  comanda: "https://comanda-joseph.vercel.app",
};

const PROYECTOS = [
  { id: "retorna", nombre: "Retorna", dato: "Motor de reglas · Java y React", img: "/img/retorna-tienda.png" },
  { id: "kontia", nombre: "Kontia", dato: "SaaS de punto de venta y ERP · Java y React", img: "/img/kontia-inicio.png" },
  { id: "surco", nombre: "Surco", dato: "Plataforma comunitaria · Flutter y Java", img: "/img/surco-tablero.png" },
  { id: "comanda", nombre: "Comanda", dato: "Restaurantes en tiempo real · Java y React", img: "/img/comanda-estacion.png" },
  { id: "lupa", nombre: "Lupa", dato: "Lector de facturas con IA · Java y React", img: "/img/lupa-revision.jpg" },
];

const TECNOLOGIAS = ["Java 21", "Spring Boot", "Arquitectura limpia", "React", "TypeScript", "Flutter", "PostgreSQL", "MySQL", "Docker", "GitHub Actions", "Pruebas automáticas"];

export default function App() {
  return (
    <>
      <a className="saltar" href="#proyectos">Ir a los proyectos</a>
      <Progreso />
      <Portada />
      <Franja className="franja" items={TECNOLOGIAS} />
      <main>
        <Indice />
        <Retorna />
        <Kontia />
        <Surco />
        <Comanda />
        <Lupa />
        <Trabajo />
        <Contacto />
      </main>
      <Pie />
    </>
  );
}

/* ---------- Portada: el nombre entra letra por letra y se abre al bajar ---------- */
function Portada() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const xUno = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const xDos = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const yFoto = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacidad = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <header className="portada" id="inicio" ref={ref}>
      <h1 className="nombre" aria-label="Joseph Paredes, ingeniero de sistemas">
        <motion.span className="nombre__uno" style={{ x: xUno }}><Letras texto="Joseph" delay={0.1} /></motion.span>
        <motion.span className="nombre__dos" style={{ x: xDos }}><Letras texto="Paredes" delay={0.35} /></motion.span>
      </h1>
      <motion.div className="escena escena--uno" style={{ opacity: opacidad }}>
        <div className="escena__texto">
          <motion.p className="lema" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.7 }}>
            Ingeniero de sistemas. Diseño y construyo software para negocios reales: APIs en Java con arquitectura limpia y las apps web y móviles que las usan.
          </motion.p>
          <motion.div className="acciones" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.85 }}>
            <Magnetico className="boton" href="#proyectos">Ver los proyectos</Magnetico>
            <a className="enlace" href={GITHUB}>GitHub →</a>
          </motion.div>
        </div>
        <motion.nav className="menu" aria-label="Secciones" initial="o" animate="v" transition={{ staggerChildren: 0.08, delayChildren: 1 }}>
          {[["#proyectos", "Proyectos"], ["#como-trabajo", "Cómo trabajo"], ["#contacto", "Contacto"]].map(([h, t]) => (
            <motion.a key={h} href={h} variants={{ o: { opacity: 0, x: -16 }, v: { opacity: 1, x: 0 } }} whileHover={{ x: 6 }}>{t}</motion.a>
          ))}
        </motion.nav>
        <motion.figure className="escena__foto" style={{ y: yFoto }}
          initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 1.3, ease: EASE, delay: 0.4 }}>
          <Inclina className="escena__inclina" max={6}>
            <img src="/img/surco-movil.jpg" width="750" height="1624" alt="Tablero de precios de Surco en un celular: lo más caro, lo más barato y el producto que más varía en el último mes." />
          </Inclina>
        </motion.figure>
      </motion.div>
    </header>
  );
}

/* ---------- Índice: los nombres son la navegación; la vista previa sigue al que se señala ---------- */
function Indice() {
  const [activo, setActivo] = useState(0);
  return (
    <section className="indice" id="proyectos" aria-labelledby="t-proyectos">
      <Sube as="h2" id="t-proyectos" className="titulo-seccion">Cinco proyectos</Sube>
      <div className="indice__cuerpo">
        <ul className="indice__lista">
          {PROYECTOS.map((p, i) => (
            <Sube as="li" key={p.id} delay={i * 0.1}>
              <a href={`#${p.id}`} className={i === activo ? "activo" : ""} onMouseEnter={() => setActivo(i)} onFocus={() => setActivo(i)}>
                <motion.span className="indice__nombre" animate={{ x: i === activo ? 18 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}>
                  {p.nombre}
                </motion.span>
                <span className="indice__dato">{p.dato}</span>
              </a>
            </Sube>
          ))}
        </ul>
        <div className="indice__marco" aria-hidden="true">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img key={activo} src={PROYECTOS[activo].img} alt=""
              initial={{ clipPath: "inset(0 0 100% 0)", scale: 1.12 }} animate={{ clipPath: "inset(0 0 0% 0)", scale: 1 }}
              exit={{ opacity: 0.4 }} transition={{ duration: 0.7, ease: EASE }} />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ---------- Cabeza de capítulo: el nombre se desliza con el scroll ---------- */
function Cabeza({ id, nombre, que }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  return (
    <div className="capitulo__cabeza" ref={ref}>
      <motion.h2 id={`t-${id}`} className="capitulo__nombre" style={{ x }} aria-label={nombre}>
        <Letras texto={nombre} enVista paso={0.05} />
      </motion.h2>
      <Palabras className="capitulo__que" texto={que} delay={0.3} />
    </div>
  );
}

function EnVivo({ href, children = "Probar la demo en vivo" }) {
  return <Magnetico className="boton boton--claro" href={href} target="_blank" rel="noreferrer">{children} ↗</Magnetico>;
}

/* ---------- Retorna ---------- */
function Retorna() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "4%"]);
  return (
    <section className="capitulo capitulo--retorna" id="retorna" aria-labelledby="t-retorna">
      <Cabeza id="retorna" nombre="Retorna" que="Decide en segundos si un cambio o una devolución procede, y guarda por qué." />
      <div className="retorna">
        <div className="retorna__texto">
          <Sube as="p">Una tienda de moda en línea recibe cientos de solicitudes de cambio. Cada una depende de la ventana de días, el estado de la prenda, la etiqueta, el canal de compra, las campañas, el stock de la talla y la ciudad. Retorna pasa la solicitud por un motor de 30 reglas, se detiene en la primera que no se cumple y deja la traza de cada evaluación, así que cualquier rechazo se explica solo.</Sube>
          <Sube><Evaluador /></Sube>
          <Sube as="p" className="datos">Java 21 · Spring Boot · MySQL y Flyway · React y Vite · arquitectura limpia: el dominio no conoce Spring ni JDBC.</Sube>
          <Sube className="enlaces">
            <EnVivo href={DEMOS.retorna} />
            <a href={`${GITHUB}/retorna-backend`}>Código del backend →</a>
            <a href={`${GITHUB}/retorna-frontend`}>Código del frontend →</a>
          </Sube>
        </div>
        <figure className="retorna__foto" ref={ref}>
          <div className="retorna__ventana">
            <motion.img style={{ y }} src="/img/retorna-tienda.png" width="1440" height="2100" loading="lazy" alt="Tienda de Retorna: catálogo de la colección Brisa con precios, tallas disponibles y descuentos." />
          </div>
          <figcaption>La tienda de demostración. El servidor, no el navegador, lee precio, stock y días transcurridos: si llegaran del navegador, decidirían la aprobación desde ahí.</figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ---------- Kontia: la pantalla se endereza al subir ---------- */
function Kontia() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const suave = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  const rotateX = useTransform(suave, [0, 1], [28, 0]);
  const scale = useTransform(suave, [0, 1], [0.82, 1]);
  const columnas = [
    ["El problema", "Una tienda de barrio lleva la caja en un programa, el inventario en Excel y la contabilidad con un contador externo. Kontia junta todo: cada venta descuenta inventario, genera su asiento contable y, si hace falta, su factura electrónica ante la DIAN."],
    ["La arquitectura", "Nació como 12 microservicios detrás de un gateway y hoy migra a un monolito modular. Cada módulo habla con otro a través de un puerto de su dominio, así que pasar de una llamada HTTP a una en proceso no toca la lógica de negocio."],
    ["Lo que trae", "Multiempresa con permisos por rol, kárdex, compras con importación de facturas, plan de cuentas y estados financieros, nómina, reportes a Excel y tema claro y oscuro. 105 pruebas automáticas en el monolito."],
  ];
  return (
    <section className="capitulo capitulo--kontia" id="kontia" aria-labelledby="t-kontia">
      <Cabeza id="kontia" nombre="Kontia" que="Punto de venta, inventario, contabilidad, nómina y factura electrónica para pymes colombianas." />
      <div className="kontia__escenario" ref={ref}>
        <motion.figure className="kontia__foto" style={{ rotateX, scale, transformPerspective: 1400 }}>
          <img src="/img/kontia-inicio.png" width="1440" height="900" loading="lazy" alt="Panel de inicio de Kontia con la tendencia de ventas y el flujo de caja de una tienda de ejemplo." />
        </motion.figure>
      </div>
      <div className="kontia__columnas">
        {columnas.map(([t, p], i) => (
          <Sube key={t} delay={i * 0.12}>
            <h3>{t}</h3>
            <p>{p}</p>
          </Sube>
        ))}
      </div>
      <Sube as="p" className="datos">Java 21 · Spring Boot · Spring Cloud Gateway · MySQL · Docker · React 19 · TypeScript · Ant Design · TanStack Query</Sube>
      <Sube className="enlaces">
        <EnVivo href={DEMOS.kontia} />
        <a href={`${GITHUB}/kontia-backend`}>Código del backend →</a>
        <a href={`${GITHUB}/kontia-frontend`}>Código del frontend →</a>
      </Sube>
    </section>
  );
}

/* ---------- Surco: el celular flota y gira con el scroll; la demo se abre aquí mismo ---------- */
function Surco() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 6]);
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const [abierto, setAbierto] = useState(false);

  return (
    <section className="capitulo capitulo--surco" id="surco" aria-labelledby="t-surco">
      <Cabeza id="surco" nombre="Surco" que="Los productores reportan lo que les pagan por su cosecha y todos ven el precio de hoy." />
      <div className="surco" ref={ref}>
        <motion.figure className="surco__movil" style={{ rotate, y }}>
          <motion.img src="/img/surco-movil.jpg" width="750" height="1624" loading="lazy"
            alt="Surco en el celular: tablero de precios con botones grandes para descargar a Excel e imprimir."
            animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
        </motion.figure>
        <div className="surco__texto">
          <Sube as="p">En los mercados campesinos el que vende casi nunca sabe a cuánto se está pagando su producto en la plaza de al lado. Surco es una app móvil hecha para gente que no usa apps: letra grande, alto contraste, funciona sin señal y avisa cuando cambia el precio de lo que sigues. Un tablero web resume todo para quien negocia.</Sube>
          <Sube className="surco__cifras">
            <div><strong><Cuenta hasta={444} /></strong><span>pruebas automáticas</span></div>
            <div><strong><Cuenta hasta={3} /></strong><span>plataformas: Android, iOS y web</span></div>
          </Sube>
          <Sube as="p" className="datos">Flutter (Android, iOS y web) · Java 21 · Spring Boot · PostgreSQL · Firebase Cloud Messaging · GitHub Actions publica el APK en cada versión. Hecho con Ana María Mendoza Moreno.</Sube>
          <Sube className="enlaces"><a href={`${GITHUB}/surco`}>Código →</a></Sube>
        </div>
      </div>
      <div className="demo" id="demo">
        <Sube className="demo__cabeza">
          <h3>Pruébalo aquí</h3>
          <p>El tablero real de Surco, compilado para correr en tu navegador con cinco semanas de precios de ejemplo. Toca un producto, cambia los filtros o descarga el Excel.</p>
          {abierto
            ? <a className="enlace" href={DEMOS.surco} target="_blank" rel="noreferrer">Abrir en pantalla completa ↗</a>
            : <Magnetico as="button" type="button" className="boton boton--claro" onClick={() => setAbierto(true)}>Abrir el tablero</Magnetico>}
        </Sube>
        <Sube className="demo__marco" y={60}>
          <AnimatePresence mode="wait">
            {abierto
              ? <motion.iframe key="demo" src={DEMOS.surco} title="Demo del tablero de precios de Surco" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: EASE }} />
              : <motion.img key="foto" src="/img/surco-tablero.png" width="1440" height="1100" loading="lazy" exit={{ opacity: 0, scale: 1.04 }}
                  alt="Tablero de precios de Surco: lo más caro, lo más barato, precio por producto, reportes por categoría y cómo ha cambiado el café." />}
          </AnimatePresence>
        </Sube>
      </div>
    </section>
  );
}

/* ---------- Comanda: las dos pantallas se cruzan con el scroll ---------- */
const VISTAS_COMANDA = [
  ["Cliente", "La web del local: la hamburguesa de la semana se arma ingrediente por ingrediente al bajar, las bebidas giran, hay cupones y el pedido se sigue en vivo."],
  ["Mesero", "Entra con su PIN desde el celular, toma el pedido con notas y sabe cuándo un plato está listo."],
  ["Estación", "El plano de mesas: libres, ocupadas, cuántas sillas y el pedido general de cada una."],
  ["Cocina", "Las comandas ordenadas por tiempo de espera, de la cola a listas para salir."],
  ["Caja", "Cobra con propina, divide la cuenta, despacha domicilios y cierra el día."],
  ["Administrador", "Decide si los meseros usan celular o solo la estación, y edita menú, mesas y perfiles."],
];

function Comanda() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yAtras = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const yFrente = useTransform(scrollYProgress, [0, 1], ["30%", "-25%"]);
  return (
    <section className="capitulo capitulo--comanda" id="comanda" aria-labelledby="t-comanda">
      <Cabeza id="comanda" nombre="Comanda" que="Del celular del mesero a la cocina, sin papelitos. Un sistema completo para restaurantes." />
      <div className="comanda__pantallas" ref={ref}>
        <motion.img className="comanda__atras" style={{ y: yAtras }} src="/img/comanda-cliente.png" width="1440" height="900" loading="lazy"
          alt="Web del cliente de Comanda: foto grande de una hamburguesa y la pregunta de si recoge el pedido o se lo llevan." />
        <motion.img className="comanda__frente" style={{ y: yFrente }} src="/img/comanda-cocina.png" width="1440" height="900" loading="lazy"
          alt="Pantalla de cocina de Comanda: comandas en cola, preparando y listas, con notas y minutos de espera." />
      </div>
      <Sube as="p" className="comanda__intro">Seis vistas, una por perfil, conectadas en tiempo real. La demo crea tu propio restaurante en el servidor y te muestra un código QR: escanéalo, entra como mesero desde tu celular y el pedido aparece al instante en la cocina del computador.</Sube>
      <ul className="comanda__vistas">
        {VISTAS_COMANDA.map(([t, p], i) => (
          <Sube as="li" key={t} delay={(i % 3) * 0.1}><h3>{t}</h3><p>{p}</p></Sube>
        ))}
      </ul>
      <Sube as="p" className="datos">Java 21 · Spring Boot · PostgreSQL · WebSocket · React 19 · Motion. Las reglas viven en el servidor y la base resuelve las carreras: dos cajas no cobran dos veces la misma cuenta ni dos meseros abren dos cuentas en la misma mesa.</Sube>
      <Sube className="enlaces">
        <EnVivo href={DEMOS.comanda} />
        <a href={`${GITHUB}/comanda-backend`}>Código del backend →</a>
        <a href={`${GITHUB}/comanda`}>Código del frontend →</a>
      </Sube>
    </section>
  );
}

/* ---------- Lupa: la factura entra, los errores salen ---------- */
const PASOS_LUPA = [
  ["Lee", "Claude Opus 5.5 convierte la foto o el PDF en datos con salida estructurada. Lo que no se lee con seguridad vuelve vacío y marcado, nunca inventado."],
  ["Revisa", "Reglas propias en Java, sin IA: el dígito de verificación del NIT con el algoritmo de la DIAN, cada producto, el IVA de cada tarifa y el total."],
  ["Corrige", "Lo que no cuadra sale resaltado en su campo; al corregirlo el servidor vuelve a validar al instante. Luego se descarga en JSON o en CSV para Excel."],
];

function Lupa() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yAtras = useTransform(scrollYProgress, [0, 1], ["12%", "-8%"]);
  const yFrente = useTransform(scrollYProgress, [0, 1], ["28%", "-22%"]);
  return (
    <section className="capitulo capitulo--lupa" id="lupa" aria-labelledby="t-lupa">
      <Cabeza id="lupa" nombre="Lupa" que="La IA lee la factura del proveedor; la aritmética decide si se le cree." />
      <div className="comanda__pantallas" ref={ref}>
        <motion.img className="comanda__atras" style={{ y: yAtras }} src="/img/lupa-inicio.png" width="1440" height="900" loading="lazy"
          alt="Portada de Lupa: arrastrar una factura o probar con una de las tres facturas de ejemplo." />
        <motion.img className="comanda__frente lupa__frente" style={{ y: yFrente }} src="/img/lupa-revision.jpg" width="800" height="506" loading="lazy"
          alt="Revisión en Lupa: la factura a un lado y los datos al otro, con la línea que no cuadra marcada en rojo." />
      </div>
      <Sube as="p" className="comanda__intro">Digitar facturas de proveedores es lento y se presta a errores. Lupa no solo usa IA: desconfía de ella. Prueba la factura de ejemplo con un error de suma y mira cómo lo encuentra.</Sube>
      <ul className="comanda__vistas">
        {PASOS_LUPA.map(([t, p], i) => (
          <Sube as="li" key={t} delay={i * 0.1}><h3>{t}</h3><p>{p}</p></Sube>
        ))}
      </ul>
      <Sube as="p" className="datos">Java 21 · Spring Boot · SDK oficial de Anthropic · Claude Opus 5.5 · PDFBox · React 19 · Motion. Cupo diario por visitante, archivos revisados por sus primeros bytes y pruebas que no gastan dinero (la IA se simula).</Sube>
      <Sube className="enlaces">
        <EnVivo href="https://lupa-joseph.vercel.app/?ejemplo=factura-error-suma.png">Ver un ejemplo en vivo</EnVivo>
        <a href={`${GITHUB}/lupa-backend`}>Código del backend →</a>
        <a href={`${GITHUB}/lupa`}>Código del frontend →</a>
      </Sube>
    </section>
  );
}

/* ---------- Cómo trabajo ---------- */
const PRACTICAS = [
  { titulo: "Arquitectura limpia", texto: "El dominio no depende de ningún framework. Las dependencias apuntan hacia adentro y ArchUnit hace fallar la compilación si alguien rompe la regla.",
    codigo: "domain/          reglas y modelos, sin Spring\n  model/  port/  usecase/\napplication/     orquesta casos de uso\ninfraestructure/ JPA, HTTP, Factus, REST\nweb → application → domain" },
  { titulo: "Pruebas primero", texto: "Las reglas de negocio se prueban sin base de datos. Las apps de Surco corren contra un servidor falso, el mismo que alimenta las demos de arriba.",
    codigo: "Retorna  motor de reglas       14 pruebas\nKontia   monolito modular     105 pruebas\nSurco    API                  118 pruebas\n         app móvil            164 pruebas\n         tablero web          162 pruebas" },
  { titulo: "Todo automatizado", texto: "Cada cambio pasa por análisis, pruebas y compilación en GitHub Actions. Las claves viven en variables de entorno, nunca en el repositorio.",
    codigo: "on: push\njobs:\n  analizar   flutter analyze\n  probar     ./mvnw test · flutter test\n  compilar   apk · web\non: tag v*   publica el APK en Releases" },
  { titulo: "Documentado para el siguiente", texto: "Cada proyecto explica por qué se eligió cada herramienta, cómo se instala y cómo se despliega, para que otra persona pueda continuarlo.",
    codigo: "docs/\n  arquitectura.md       decisiones-tecnicas.md\n  manual-tecnico.md     diccionario-de-datos.md\n  despliegue.md         uml/  xp/" },
];

function Trabajo() {
  return (
    <section className="trabajo" id="como-trabajo" aria-labelledby="t-trabajo">
      <div className="trabajo__titulo">
        <h2 id="t-trabajo" aria-label="Cómo trabajo"><Letras texto="Cómo" enVista /><br /><Letras texto="trabajo" enVista delay={0.15} /></h2>
        <Sube className="trabajo__total">
          <strong><Cuenta hasta={563} duracion={2.2} /></strong>
          <span>pruebas automáticas entre los tres proyectos</span>
        </Sube>
      </div>
      <div className="trabajo__pasos">
        {PRACTICAS.map((p, i) => (
          <Sube as="article" className="practica" key={p.titulo} delay={(i % 2) * 0.15} whileHover={{ y: -6 }}>
            <h3>{p.titulo}</h3>
            <p>{p.texto}</p>
            <Codigo texto={p.codigo} />
          </Sube>
        ))}
      </div>
    </section>
  );
}

/* ---------- Contacto: las letras de la dirección saltan al pasar el puntero ---------- */
function Contacto() {
  const [usuario, dominio] = CORREO.split("@");
  const letra = (c, i) => (
    <motion.span key={i} style={{ display: "inline-block" }} variants={{ quieto: { y: 0 }, salta: { y: [0, -14, 0], transition: { duration: 0.45, delay: i * 0.018 } } }}>{c}</motion.span>
  );
  return (
    <section className="contacto" id="contacto" aria-labelledby="t-contacto">
      <div className="contacto__cabeza">
        <Palabras className="contacto__frase" texto="¿Tienes un proyecto o una vacante? Escríbeme y lo hablamos." />
        <h2 id="t-contacto" className="visualmente-oculto">Contacto</h2>
        <Sube as="p" className="contacto__nota" delay={0.2}>
          Todo el código de Retorna, Kontia, Surco, Comanda y Lupa está en mi <a href={GITHUB}>GitHub</a>, con su documentación y sus pruebas. También estoy en <a href={LINKEDIN}>LinkedIn</a>. Vivo en Colombia y trabajo en español.
        </Sube>
      </div>
      <Sube y={60}>
        <motion.a className="contacto__direccion" href={`mailto:${CORREO}?subject=Contacto%20desde%20tu%20portafolio`}
          initial="quieto" whileHover="salta" whileFocus="salta" aria-label={CORREO}>
          <span aria-hidden="true"><span className="sin-corte">{[...usuario, "@"].map(letra)}</span><wbr /><span className="sin-corte">{[...dominio].map((c, i) => letra(c, i + usuario.length + 1))}</span></span>
        </motion.a>
      </Sube>
    </section>
  );
}

/* ---------- Pie: el nombre corre de lado a lado con el scroll ---------- */
function Pie() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["30%", "0%"]);
  return (
    <footer className="pie" ref={ref}>
      <motion.p className="pie__nombre" aria-hidden="true" style={{ x }}>Joseph Paredes</motion.p>
      <div className="pie__fila">
        <ul className="pie__lugares">
          {PROYECTOS.map((p) => <li key={p.id}><motion.a href={`#${p.id}`} whileHover={{ x: 8 }} style={{ display: "inline-block" }}>{p.nombre}</motion.a></li>)}
        </ul>
        <ul className="pie__enlaces">
          <li><a href="#como-trabajo">Cómo trabajo</a></li>
          <li><a href={`mailto:${CORREO}`}>Correo</a></li>
          <li><a href={GITHUB}>GitHub</a></li>
          <li><a href={LINKEDIN}>LinkedIn</a></li>
        </ul>
      </div>
      <div className="pie__final">
        <p>© 2026 Joseph Alejandro Paredes Gaitán · Colombia. Las tiendas y datos de las capturas son de ejemplo.</p>
        <a href="#inicio">Volver arriba ↑</a>
      </div>
    </footer>
  );
}
