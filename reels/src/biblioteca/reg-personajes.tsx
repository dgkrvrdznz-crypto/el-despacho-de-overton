// Registro de personajes: cada ficha produce varias piezas con nombre, metadatos y forma de uso.
import React from 'react';
import type { Activo } from './base';
import { Persona, PERSONAS, JURISTAS, FIGURAS, CAJAS, type Ficha, type Gesto, type Pose } from './personajes';
import { BANDERAS } from './banderas';

type Var = { suf: string; pose: Pose; gesto: Gesto; giro?: number; desc: string; emocion: string; funcion: string; anim: string; atrilC?: string };
const ESTILO = 'Ilustración plana con volumen suave del estilo Google Spain v2: caricatura amable, sin texto.';

const VAR_POLITICO: Var[] = [
  { suf: 'RETRATO_SERIO_01', pose: 'busto', gesto: 'serio', desc: 'Busto frontal con gesto serio.', emocion: 'seriedad, autoridad', funcion: 'Presentar al personaje la primera vez que se nombra.', anim: 'Respira, parpadea, mira a los lados y ladea la cabeza con f. Entrada con escala 0,9→1.' },
  { suf: 'HABLANDO_01', pose: 'busto', gesto: 'habla', desc: 'Busto hablando con la mano abierta; la boca se mueve con el fotograma.', emocion: 'argumento, declaración', funcion: 'Cuando la voz cita lo que dijo o defendió.', anim: 'Boca, cejas, cabeza y mano se mueven con f; con la prop `voz` (0-1) la boca sigue el volumen de la voz real.' },
  { suf: 'ENFADO_01', pose: 'busto', gesto: 'enfado', desc: 'Busto con el ceño fruncido y la boca tensa.', emocion: 'enfado, rechazo', funcion: 'Reacción a una sentencia, sanción o derrota documentada.', anim: 'Niega con la cabeza y agita el puño entre f=14 y f=106.' },
  { suf: 'SORPRESA_01', pose: 'busto', gesto: 'sorpresa', desc: 'Busto con cejas levantadas y boca abierta.', emocion: 'sorpresa, incredulidad', funcion: 'Giro del guion: algo que no esperaba.', anim: 'La cabeza y las cejas saltan en f=0 y las manos se abren enseguida: hacer coincidir f=0 con el giro de la voz.' },
  { suf: 'DISCURSO_ATRIL_01', pose: 'atril', gesto: 'habla', desc: 'Discurso desde un atril con micrófonos, señalando con el dedo.', emocion: 'solemnidad, mensaje público', funcion: 'Comparecencias, discursos ante la ONU o el Parlamento.', anim: 'La mano sube del atril (f=10-28), marca el compás con el dedo, dice «no» con él (f=84-144) y vuelve a apoyarse.' },
  { suf: 'NEGOCIACION_MESA_01', pose: 'mesa', gesto: 'serio', giro: 0.35, desc: 'Sentado a una mesa de negociación con papeles, micro, vaso y su bandera.', emocion: 'negociación, cálculo', funcion: 'Cumbres, negociaciones y reuniones bilaterales (enfrentar a otro con giro opuesto).', anim: 'Abre la mano para explicar (f=20-108) y luego tamborilea. Dos piezas enfrentadas con giro ± y `fase` distinta.' },
  { suf: 'CUERPO_ENTERO_01', pose: 'cuerpo', gesto: 'serio', desc: 'Figura de cuerpo entero de pie.', emocion: 'presencia', funcion: 'Llegadas, fotos de familia, caminar hacia una sede.', anim: 'Cambia el peso de pierna, los brazos cuelgan con retraso y gesticula hacia f=150-235.' },
  { suf: 'CON_BANDERA_01', pose: 'bandera', gesto: 'serio', desc: 'Busto delante de su bandera ondeando.', emocion: 'representación nacional', funcion: 'Presentar a un país a través de su dirigente.', anim: 'La bandera ondea y la figura respira, mira y parpadea con f.' },
];
const VAR_MOVIMIENTO: Var[] = [
  { suf: 'CAMINANDO_01', pose: 'camina', gesto: 'serio', desc: 'Camina de frente: levanta los pies, bracea y el cuerpo sube y baja.', emocion: 'avance, decisión', funcion: 'Llegar a una sede, ir a votar, entrar o irse de una negociación.', anim: 'Camina en el sitio con f: acercarlo con escala 0,8→1 para que avance hacia la cámara.' },
  { suf: 'APLAUDIENDO_01', pose: 'aplaude', gesto: 'sonrisa', desc: 'Aplaude con las dos manos, sonriendo.', emocion: 'celebración, apoyo', funcion: 'Aprobar una ley, ganar una votación, cerrar un congreso.', anim: 'Las palmas chocan cada 13 fotogramas; varias figuras con `fase` distinta hacen una ovación creíble.' },
  { suf: 'SALUDANDO_01', pose: 'saludo', gesto: 'sonrisa', desc: 'Saluda al público con el brazo en alto.', emocion: 'cercanía, victoria', funcion: 'Mítines, noches electorales, despedidas.', anim: 'El antebrazo va y viene y la mano llega con retraso.' },
];
VAR_POLITICO.push(...VAR_MOVIMIENTO);
const VAR_JURISTA: Var[] = [
  VAR_POLITICO[0], VAR_POLITICO[1],
  { suf: 'ESTRADO_01', pose: 'atril', gesto: 'habla', atrilC: '#5C3B22', desc: 'En el estrado de madera, explicando con el dedo levantado.', emocion: 'autoridad intelectual', funcion: 'Explicar una teoría, un alegato o una acusación.', anim: 'Igual que el discurso: boca y brazo con f.' },
  VAR_POLITICO[6],
];
const VAR_FIGURA: Var[] = [
  { suf: 'BUSTO_01', pose: 'busto', gesto: 'serio', desc: 'Busto sin cara.', emocion: 'neutra', funcion: 'Representar un papel (juez, diplomático, ciudadano) sin señalar a nadie.', anim: 'Entrada con rebote; varias copias forman grupo.' },
  { suf: 'CUERPO_ENTERO_01', pose: 'cuerpo', gesto: 'serio', desc: 'Cuerpo entero sin cara.', emocion: 'neutra', funcion: 'Poblar escenas, colas, salas y fronteras.', anim: 'Andar: desplazar con bote; repetir con distinto color.' },
  { suf: 'SALUDO_01', pose: 'saluda', gesto: 'serio', giro: 0.4, desc: 'Cuerpo entero tendiendo la mano.', emocion: 'acuerdo, cortesía', funcion: 'Apretones de manos y presentaciones de credenciales.', anim: 'Dos figuras con giro opuesto que se acercan hasta tocarse las manos.' },
  { suf: 'MESA_01', pose: 'mesa', gesto: 'serio', desc: 'Sentado a una mesa con papeles y micro.', emocion: 'deliberación', funcion: 'Rellenar mesas de negociación y salas de votación.', anim: 'Fila de copias con distinta bandera.' },
];

const slug = (k: string) => k.toUpperCase();
function piezas(cat: 'PERSONAJE' | 'JURISTA' | 'FIGURA', key: string, fi: Ficha, vars: Var[]): Activo[] {
  const real = cat !== 'FIGURA';
  const pais = BANDERAS[fi.pais]?.nombre ?? fi.pais;
  return vars.map((v) => {
    const [x, y, w, h] = CAJAS[v.pose];
    return {
      id: `${cat}_${slug(key)}_${v.suf}`, cat, sub: cat === 'FIGURA' ? 'figura genérica' : fi.epoca ? `figura ${fi.epoca}` : 'figura actual',
      quien: fi.nombre + (fi.rol ? ` (${fi.rol})` : ''), desc: `${fi.nombre}: ${v.desc}`,
      aparece: `${fi.nombre}${real ? '' : ' sin rasgos faciales'}, ${v.pose === 'mesa' ? 'mesa con papeles, micrófono, vaso y bandera de ' + pais : v.pose === 'atril' ? 'atril con micrófonos' : v.pose === 'bandera' ? 'bandera de ' + pais : 'fondo transparente'}.`,
      emocion: v.emocion, funcion: v.funcion,
      usoReel: real ? 'Noticias y análisis en los que aparece este personaje; casos históricos; comparativas entre dirigentes.' : 'Cualquier reel que necesite un papel sin identificar a nadie real.',
      claves: [fi.nombre, ...(fi.rol ? fi.rol.split(/[ ,()]+/).filter((s) => s.length > 4) : []), pais, v.pose, v.gesto, cat.toLowerCase()],
      estilo: ESTILO, w, h, transparente: true, tipo: real ? 'ilustración' : 'ilustración', real: real ? 'real' : 'genérico',
      aviso: [real ? 'Caricatura reconocible por rasgos de siempre: rotular el nombre en pantalla la primera vez. No atribuirle gestos ni frases que no consten.' : 'Sin cara a propósito: no usar para señalar a una persona concreta.', fi.aviso ?? ''].filter(Boolean).join(' '),
      animacion: v.anim, registro: v.pose === 'atril' || v.pose === 'bandera' ? 'marino' : v.pose === 'mesa' ? 'mesa' : 'cualquiera',
      pinta: (f: number) => <g transform={`translate(${-x} ${-y})`}><Persona fi={fi} pose={v.pose} gesto={v.gesto} giro={v.giro ?? 0} f={f} atrilC={v.atrilC} /></g>,
      codigo: `<Persona fi={${cat === 'PERSONAJE' ? 'PERSONAS' : cat === 'JURISTA' ? 'JURISTAS' : 'FIGURAS'}.${key}} pose="${v.pose}" gesto="${v.gesto}"${v.giro ? ` giro={${v.giro}}` : ''} f={f} />`,
    } as Activo;
  });
}

export const REG_PERSONAJES: Activo[] = [
  ...Object.entries(PERSONAS).flatMap(([k, fi]) => piezas('PERSONAJE', k, fi, VAR_POLITICO)),
  ...Object.entries(JURISTAS).flatMap(([k, fi]) => piezas('JURISTA', k, fi, VAR_JURISTA)),
  ...Object.entries(FIGURAS).flatMap(([k, fi]) => piezas('FIGURA', k, fi, VAR_FIGURA)),
];
