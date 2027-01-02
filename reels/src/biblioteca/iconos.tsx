/** @jsxRuntime automatic @jsxImportSource ./natural-jsx */
// Iconos unificados (300x300, centro 0,0): disco de color con pictograma blanco, trazo 18, puntas redondas.
// Sirven para listas, tarjetas, contadores y para marcar puntos sobre un mapa.
import React from 'react';
import { P } from './base';

type I = { nombre: string; claves: string[]; c: string; d: React.ReactNode };
const T = { stroke: '#fff', strokeWidth: 18, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
const B = { fill: '#fff' };

export const ICONOS: Record<string, I> = {
  BALANZA: { nombre: 'Balanza', claves: ['justicia', 'equilibrio', 'tribunal'], c: P.navy, d: <g {...T}><path d="M0 -80 V80 M-50 80 H50 M-80 -50 H80" /><path d="M-80 -50 L-110 20 H-50 Z M80 -50 L50 20 H110 Z" /></g> },
  MAZO: { nombre: 'Mazo', claves: ['juez', 'sentencia', 'decisión'], c: P.burdeos, d: <g {...T}><rect x={-70} y={-90} width={90} height={50} rx={10} transform="rotate(-40)" /><path d="M-5 -30 L80 55 M-80 85 H40" /></g> },
  DOCUMENTO: { nombre: 'Documento', claves: ['tratado', 'norma', 'texto'], c: P.azul, d: <g {...T}><path d="M-60 -90 H30 L65 -55 V90 H-60 Z" /><path d="M-30 -30 H35 M-30 10 H35 M-30 50 H10" /></g> },
  FIRMA: { nombre: 'Firma', claves: ['firmar', 'acuerdo', 'ratificar'], c: P.haya, d: <g {...T}><path d="M-90 60 Q-60 -10 -40 40 T10 30 T60 40" /><path d="M30 -80 L80 -30 L20 30 L-10 0 Z" /></g> },
  SELLO: { nombre: 'Sello', claves: ['oficial', 'aprobado', 'validar'], c: P.lacre, d: <g {...T}><path d="M-30 -90 H30 V-30 Q70 -20 70 20 H-70 Q-70 -20 -30 -30 Z" /><path d="M-90 70 H90" /></g> },
  GLOBO: { nombre: 'Globo', claves: ['mundo', 'internacional', 'global'], c: P.onu, d: <g {...T}><circle r={90} /><ellipse rx={40} ry={90} /><path d="M-90 0 H90 M-75 -45 H75 M-75 45 H75" /></g> },
  BANDERA: { nombre: 'Bandera', claves: ['país', 'Estado', 'soberanía'], c: P.rojo, d: <g {...T}><path d="M-60 100 V-90" /><path d="M-60 -90 Q0 -120 30 -80 T90 -70 V20 Q40 40 20 0 T-60 0" /></g> },
  EDIFICIO: { nombre: 'Institución', claves: ['institución', 'sede', 'organismo'], c: P.navy2, d: <g {...T}><path d="M-90 -30 L0 -90 L90 -30 Z M-90 90 H90 M-60 -10 V65 M-20 -10 V65 M20 -10 V65 M60 -10 V65" /></g> },
  HEMICICLO: { nombre: 'Parlamento', claves: ['parlamento', 'votación', 'escaños'], c: P.azulClaro, d: <g {...T}><path d="M-90 50 A90 90 0 0 1 90 50 M-55 50 A55 55 0 0 1 55 50 M-20 50 A20 20 0 0 1 20 50" /><path d="M-100 80 H100" /></g> },
  VOTO: { nombre: 'Voto', claves: ['urna', 'elección', 'democracia'], c: P.verde, d: <g {...T}><rect x={-80} y={-10} width={160} height={100} rx={12} /><path d="M-40 -10 V-80 H40 V-10" /><path d="M-30 15 H30" /></g> },
  ESCUDO: { nombre: 'Escudo', claves: ['defensa', 'protección', 'seguridad'], c: P.pizarra, d: <g {...T}><path d="M0 -95 L80 -60 V0 Q80 70 0 100 Q-80 70 -80 0 V-60 Z" /><path d="M-30 0 L-5 25 L40 -25" /></g> },
  CANDADO: { nombre: 'Candado', claves: ['sanción', 'bloqueo', 'privacidad'], c: P.carbon, d: <g {...T}><rect x={-70} y={-15} width={140} height={110} rx={16} /><path d="M-45 -15 V-45 A45 45 0 0 1 45 -45 V-15 M0 25 V55" /></g> },
  APRETON: { nombre: 'Acuerdo', claves: ['acuerdo', 'cooperación', 'pacto'], c: P.ocre, d: <g {...T}><path d="M-110 -20 L-55 -20 L-20 -45 Q5 -60 30 -45 L70 -20 L110 -20" /><path d="M-55 -20 L-55 30 L-10 70 Q5 82 18 68 Q30 80 44 64 Q58 72 66 56 Q80 56 80 38 L70 -20" /><path d="M-20 -45 L10 -10 Q24 4 40 -12" /></g> },
  PALOMA: { nombre: 'Paz', claves: ['paz', 'alto el fuego', 'tregua'], c: P.azulClaro, d: <g><path d="M-100 30 Q-60 20 -35 35 Q-30 -10 -60 -75 Q0 -60 15 5 Q35 -15 60 -20 L95 -35 L75 -10 Q85 30 50 55 Q10 80 -40 65 Q-75 55 -100 30 Z" fill="#fff" /><path d="M60 50 Q70 75 95 80" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" /><circle cx={58} cy={-8} r={7} fill={P.azulClaro} /></g> },
  ALERTA: { nombre: 'Alerta', claves: ['peligro', 'aviso', 'riesgo'], c: P.ocre, d: <g {...T}><path d="M0 -95 L95 80 H-95 Z" /><path d="M0 -30 V20" /><circle cy={52} r={8} {...B} /></g> },
  PROHIBIDO: { nombre: 'Prohibido', claves: ['prohibición', 'ilegal', 'no'], c: P.rojo, d: <g {...T}><circle r={85} /><path d="M-60 60 L60 -60" /></g> },
  CHECK: { nombre: 'Cumple', claves: ['sí', 'correcto', 'aprobado', 'legal'], c: P.verde, d: <g {...T} strokeWidth={26}><path d="M-70 0 L-20 50 L75 -55" /></g> },
  CRUZ: { nombre: 'No cumple', claves: ['no', 'rechazado', 'incorrecto'], c: P.rojo, d: <g {...T} strokeWidth={26}><path d="M-60 -60 L60 60 M60 -60 L-60 60" /></g> },
  INTERROGANTE: { nombre: 'Pregunta', claves: ['duda', 'pregunta', 'incógnita'], c: P.pizarra, d: <g {...T} strokeWidth={24}><path d="M-45 -40 Q-45 -90 0 -90 Q50 -90 50 -45 Q50 -10 0 10 V35" /><circle cy={82} r={8} {...B} /></g> },
  RELOJ: { nombre: 'Plazo', claves: ['tiempo', 'plazo', 'fecha'], c: P.navy, d: <g {...T}><circle r={90} /><path d="M0 -55 V0 L40 30" /></g> },
  CALENDARIO: { nombre: 'Calendario', claves: ['fecha', 'día', 'aniversario'], c: P.rojo, d: <g {...T}><rect x={-85} y={-70} width={170} height={160} rx={14} /><path d="M-85 -20 H85 M-45 -100 V-50 M45 -100 V-50" /><circle cx={-35} cy={30} r={8} {...B} /><circle cx={15} cy={30} r={8} {...B} /></g> },
  DINERO: { nombre: 'Dinero', claves: ['dinero', 'presupuesto', 'fondos', 'multa'], c: P.verde, d: <g {...T}><circle r={90} /><path d="M35 -40 Q0 -65 -30 -40 Q-50 0 -30 40 Q0 65 35 40 M-60 -12 H20 M-60 14 H20" /></g> },
  GRAFICO: { nombre: 'Datos', claves: ['estadística', 'datos', 'cifras'], c: P.azul, d: <g {...T}><path d="M-90 90 H90 M-60 60 V0 M-10 60 V-60 M40 60 V-20" /><path d="M-80 -30 L-20 -80 L30 -50 L85 -95" /></g> },
  PERSONA: { nombre: 'Persona', claves: ['ciudadano', 'individuo', 'derechos'], c: P.terracota, d: <g {...T}><circle cy={-45} r={40} /><path d="M-75 95 Q-75 15 0 15 Q75 15 75 95" /></g> },
  GRUPO: { nombre: 'Población', claves: ['población', 'pueblo', 'sociedad'], c: P.terracota, d: <g {...T}><circle cy={-50} r={32} /><circle cx={-70} cy={-20} r={24} /><circle cx={70} cy={-20} r={24} /><path d="M-55 95 Q-55 20 0 20 Q55 20 55 95 M-110 80 Q-110 25 -70 25 M110 80 Q110 25 70 25" /></g> },
  REFUGIADO: { nombre: 'Desplazamiento', claves: ['refugiado', 'migración', 'asilo'], c: P.onu, d: <g {...T}><circle cx={-20} cy={-70} r={26} /><path d="M-20 -40 L-30 30 L-60 95 M-30 30 L10 95 M-25 -20 L30 0 M60 -40 V80 M40 80 H80" /></g> },
  FRONTERA: { nombre: 'Frontera', claves: ['frontera', 'límite', 'territorio'], c: P.pizarra, d: <g {...T} strokeDasharray="30 22"><path d="M-20 -100 Q40 -40 -10 10 Q-60 60 20 100" /></g> },
  MAPA: { nombre: 'Territorio', claves: ['mapa', 'territorio', 'región'], c: P.haya, d: <g {...T}><path d="M-95 -60 L-35 -85 L35 -60 L95 -85 V65 L35 90 L-35 65 L-95 90 Z M-35 -85 V65 M35 -60 V90" /></g> },
  UBICACION: { nombre: 'Ubicación', claves: ['lugar', 'aquí', 'marcador'], c: P.rojo, d: <g {...T}><path d="M0 100 Q-80 10 -80 -30 A80 80 0 0 1 80 -30 Q80 10 0 100 Z" /><circle cy={-30} r={28} /></g> },
  AVION: { nombre: 'Viaje oficial', claves: ['avión', 'viaje', 'cumbre'], c: P.azulClaro, d: <g transform="rotate(-35)"><path d="M0 -105 Q14 -105 14 -80 V-25 L100 25 V48 L14 20 V65 L42 88 V102 L0 90 L-42 102 V88 L-14 65 V20 L-100 48 V25 L-14 -25 V-80 Q-14 -105 0 -105 Z" fill="#fff" /></g> },
  BARCO: { nombre: 'Barco', claves: ['mar', 'navegación', 'comercio'], c: P.navy2, d: <g {...T}><path d="M-95 20 H95 L65 75 H-65 Z M-50 20 V-40 H40 V20 M0 -40 V-90" /></g> },
  ENERGIA: { nombre: 'Energía', claves: ['energía', 'gas', 'electricidad'], c: P.ocre, d: <g {...T}><path d="M20 -100 L-55 15 H5 L-20 100 L60 -15 H0 Z" /></g> },
  PETROLEO: { nombre: 'Petróleo', claves: ['petróleo', 'crudo', 'recursos'], c: P.carbon, d: <g {...T}><path d="M0 -95 Q75 0 75 35 A75 75 0 0 1 -75 35 Q-75 0 0 -95 Z" /></g> },
  FABRICA: { nombre: 'Industria', claves: ['industria', 'empresa', 'economía'], c: P.piedra, d: <g {...T}><path d="M-95 90 V-10 L-40 25 V-10 L15 25 V-90 H55 V90 Z M-95 90 H95" /></g> },
  CHIP: { nombre: 'Tecnología', claves: ['tecnología', 'IA', 'datos', 'digital'], c: P.azul, d: <g {...T}><rect x={-55} y={-55} width={110} height={110} rx={12} /><path d="M-25 -55 V-90 M25 -55 V-90 M-25 55 V90 M25 55 V90 M-55 -25 H-90 M-55 25 H-90 M55 -25 H90 M55 25 H90" /></g> },
  NUCLEAR: { nombre: 'Nuclear', claves: ['nuclear', 'OIEA', 'armas'], c: P.ocre, d: <g><circle r={18} {...B} />{[0, 120, 240].map((a) => <path key={a} d="M0 -30 L-40 -85 A100 100 0 0 1 40 -85 Z" {...B} transform={`rotate(${a})`} />)}</g> },
  MISIL: { nombre: 'Ataque', claves: ['misil', 'ataque', 'guerra'], c: P.rojo, d: <g {...T}><path d="M-70 70 L50 -50 L80 -80 L70 -40 L-50 80 Z M-70 70 L-90 90 M-40 40 L-80 30 M-40 40 L-30 80" /></g> },
  MICROFONO: { nombre: 'Declaración', claves: ['prensa', 'declaración', 'discurso'], c: P.navy, d: <g {...T}><rect x={-30} y={-95} width={60} height={110} rx={30} /><path d="M-65 -5 A65 65 0 0 0 65 -5 M0 60 V95 M-40 95 H40" /></g> },
  OJO: { nombre: 'Vigilancia', claves: ['vigilancia', 'espionaje', 'transparencia'], c: P.pizarra, d: <g {...T}><path d="M-100 0 Q0 -90 100 0 Q0 90 -100 0 Z" /><circle r={30} /></g> },
  CADENA: { nombre: 'Vínculo', claves: ['obligación', 'vínculo', 'detención'], c: P.piedra, d: <g {...T}><rect x={-95} y={-35} width={110} height={70} rx={35} transform="rotate(-30)" /><rect x={-15} y={-35} width={110} height={70} rx={35} transform="rotate(-30)" /></g> },
  LUPA: { nombre: 'Investigación', claves: ['investigar', 'análisis', 'detalle'], c: P.haya, d: <g {...T}><circle cx={-20} cy={-20} r={60} /><path d="M25 25 L90 90" /></g> },
  CORONA: { nombre: 'Poder', claves: ['poder', 'monarquía', 'soberano'], c: P.dorado, d: <g {...T}><path d="M-90 60 L-90 -50 L-45 0 L0 -70 L45 0 L90 -50 L90 60 Z" /></g> },
  ESTRELLAS_UE: { nombre: 'Unión Europea', claves: ['UE', 'Europa', 'Bruselas'], c: '#003399', d: <g>{Array.from({ length: 12 }).map((_, k) => { const a = (k / 12) * Math.PI * 2; return <circle key={k} cx={Math.cos(a) * 75} cy={Math.sin(a) * 75} r={12} fill={P.amarillo} />; })}</g> },
  TIENDA: { nombre: 'Ayuda humanitaria', claves: ['humanitario', 'campamento', 'ayuda'], c: P.onu, d: <g {...T}><path d="M-100 80 L0 -80 L100 80 Z M0 -80 V80 M-35 80 L0 20 L35 80" /></g> },
  CRUZ_ROJA: { nombre: 'Asistencia', claves: ['sanitario', 'Cruz Roja', 'heridos'], c: '#fff', d: <g><path d="M-25 -85 H25 V-25 H85 V25 H25 V85 H-25 V25 H-85 V-25 H-25 Z" fill={P.rojo} /></g> },
  TELEFONO: { nombre: 'Llamada', claves: ['llamada', 'diplomacia', 'contacto'], c: P.verde, d: <g {...T}><path d="M-70 -85 L-30 -85 L-15 -40 L-40 -20 Q-20 25 20 40 L40 15 L85 30 L85 70 Q85 90 60 90 Q-80 80 -90 -60 Q-90 -85 -70 -85 Z" /></g> },
  CORREO: { nombre: 'Comunicación', claves: ['carta', 'nota verbal', 'mensaje'], c: P.azulClaro, d: <g {...T}><rect x={-90} y={-60} width={180} height={120} rx={12} /><path d="M-90 -60 L0 15 L90 -60" /></g> },
  LIBRO: { nombre: 'Doctrina', claves: ['libro', 'doctrina', 'estudio'], c: P.burdeos, d: <g {...T}><path d="M0 -60 Q-50 -90 -95 -70 V75 Q-50 55 0 85 Q50 55 95 75 V-70 Q50 -90 0 -60 V85" /></g> },
  ENGRANAJE: { nombre: 'Procedimiento', claves: ['procedimiento', 'mecanismo', 'funcionamiento'], c: P.pizarra, d: <g {...T}><circle r={35} /><path d={Array.from({ length: 8 }).map((_, k) => { const a = (k / 8) * Math.PI * 2; return `M${Math.cos(a) * 60} ${Math.sin(a) * 60} L${Math.cos(a) * 95} ${Math.sin(a) * 95}`; }).join(' ')} strokeWidth={30} /><circle r={70} /></g> },
  FLECHA_ARRIBA: { nombre: 'Sube', claves: ['sube', 'aumento', 'crecimiento'], c: P.verde, d: <g {...T} strokeWidth={24}><path d="M0 90 V-80 M-60 -20 L0 -85 L60 -20" /></g> },
  FLECHA_ABAJO: { nombre: 'Baja', claves: ['baja', 'caída', 'descenso'], c: P.rojo, d: <g {...T} strokeWidth={24}><path d="M0 -90 V80 M-60 20 L0 85 L60 20" /></g> },
};
