// Tipos del sistema «explicador» (vídeo vertical programático, 1080x1920 a 60 fps).
export type Preset = 'institutional_map' | 'postal_dossier' | 'geo_metrics';
export type Fondo = 'navy' | 'carbon' | 'cream' | 'slate' | 'grid';
export type TipoEscena = 'hook_map' | 'breakdown' | 'tactile' | 'comparison' | 'product_ui' | 'outro'
  | 'ref_mapa' | 'ref_ciudad' | 'ref_explosion' | 'ref_movil' | 'ref_mesa' | 'ref_filtros' | 'ref_enlace' | 'ref_cierre'
  | 'ref_saladeespera' | 'ref_reypropone' | 'ref_trespuertas' | 'ref_pactofecha' | 'ref_nosabemos' | 'ref_maletabruselas' | 'ref_votosfijos' | 'ref_sillones' | 'ref_sinprisa' | 'ref_articulo99' | 'ref_salafinal'
  | 'ref_borde' | 'ref_avisolibro' | 'ref_escudoroto' | 'ref_pactotrump' | 'ref_plumas' | 'ref_escudoplan' | 'ref_estable' | 'ref_faro' | 'ref_bordefinal'
  | 'ref_finmapa' | 'ref_refugio' | 'ref_barrera' | 'ref_misilreloj' | 'ref_cazas' | 'ref_llamada' | 'ref_sucielo' | 'ref_articulo5' | 'ref_dosversiones37' | 'ref_fronteraue'
  | 'ref_cubamapa' | 'ref_puerto' | 'ref_versiones' | 'ref_sueldo' | 'ref_farmacia' | 'ref_culpas' | 'ref_partido' | 'ref_carta' | 'ref_derecho' | 'ref_cubafinal'
  | 'ref_buscador' | 'ref_recorte' | 'ref_viaje' | 'ref_sentencia' | 'ref_tijeras' | 'ref_balanza'
  | 'ref_leyes' | 'ref_corona' | 'ref_multa' | 'ref_urna' | 'ref_palomas' | 'ref_quitar' | 'ref_serie'
  | 'ref_puente' | 'ref_cable' | 'ref_reclamacion' | 'ref_anulado' | 'ref_escudo' | 'ref_motivos' | 'ref_maletas' | 'ref_tercero'
  | 'ref_votohora' | 'ref_consulta' | 'ref_origen' | 'ref_fecha' | 'ref_sogatira' | 'ref_estudio'
  | 'ref_apagado' | 'ref_caduca' | 'ref_salida' | 'ref_engranajes' | 'ref_vetos' | 'ref_veintisiete' | 'ref_sietediez'
  | 'ref_estreno' | 'ref_desplegable' | 'ref_bloque' | 'ref_bolas' | 'ref_etiqueta' | 'ref_cinta' | 'ref_parlamentos' | 'ref_irlanda'
  | 'ref_firma' | 'ref_escaparate' | 'ref_carguero' | 'ref_dni' | 'ref_espejo' | 'ref_apellido' | 'ref_cupula' | 'ref_lupa'
  | 'ref_taximetro' | 'ref_cunado' | 'ref_lucecita' | 'ref_grabadas' | 'ref_alegato' | 'ref_plano' | 'ref_recurso' | 'ref_sonrie'
  | 'ref_ruleta' | 'ref_gol' | 'ref_estanteria' | 'ref_ensayo' | 'ref_normas' | 'ref_matraz' | 'ref_bloqueadas' | 'ref_licencia' | 'ref_pregunta'
  | 'ref_contador' | 'ref_tele' | 'ref_multitud' | 'ref_dospalabras' | 'ref_valla_pub' | 'ref_lista_vox' | 'ref_articulo57' | 'ref_portal' | 'ref_urnas_vox' | 'ref_barra'
  | 'ref_detector' | 'ref_cartela' | 'ref_tranvia' | 'ref_probeta' | 'ref_cajas' | 'ref_empleos' | 'ref_salto' | 'ref_vitrina'
  | 'ref_estante' | 'ref_banquillo' | 'ref_borra544' | 'ref_votos184' | 'ref_vuelta' | 'ref_caja557' | 'ref_legajo' | 'ref_politica' | 'ref_carteles' | 'ref_cena'
  | 'ref_gigante' | 'ref_extincion' | 'ref_copias' | 'ref_prohibido' | 'ref_aviso' | 'ref_modelos' | 'ref_aplazada' | 'ref_nevera' | 'ref_ventanilla'
  | 'ref_cajero' | 'ref_cola' | 'ref_limbo' | 'ref_dentro' | 'ref_rescates' | 'ref_paro' | 'ref_urnagriega' | 'ref_ochodias' | 'ref_sesentaanos'
  | 'ref_dedos' | 'ref_votacion' | 'ref_rebote' | 'ref_ceros' | 'ref_multaley' | 'ref_sillas' | 'ref_supremo' | 'ref_milpuntos' | 'ref_botones';
export type Transicion = 'corte' | 'barrido' | 'zoom';

export type Camara = { t: number; x?: number; y?: number; scale?: number; rot?: number; tiltX?: number; tiltY?: number };

export type EscenaSpec = {
  en: string;                       // ancla: primeras palabras de la locución donde empieza la escena
  tarde?: number;                   // segundos de retraso respecto al ancla (p. ej., el cierre tras la última palabra)
  tipo: TipoEscena;
  preset: Preset;
  fondo?: Fondo;
  trans?: Transicion;               // cómo ENTRA la escena
  beats?: Record<string, string>;   // subestados: nombre → ancla (se resuelven a fotogramas relativos)
  props?: Record<string, any>;
  ambiente?: { tipo: 'mesa' | 'gris' | 'marino'; fondo?: string; notas?: string[]; datos?: string[]; iconos?: string[]; gente?: boolean }; // relleno de márgenes (Ambiente.tsx): obligatorio salvo en el cierre
  sonidos?: { en: string | number; s: string; v?: number }[]; // efectos: en = beat o segundos desde el inicio de la escena
};

export type CasoExplicador = {
  id: string;
  /** Acabado natural de los dibujos: sí por defecto desde el caso 48; `false` lo quita. */
  natural?: boolean;
  escenas: EscenaSpec[];
  resaltar: string[];
  subtitulos?: { modo?: 'pill' | 'frame' | 'underline' | 'acumula' };
  outro?: { frase: [string, string]; dominio: string; usuario: string };
  musica_vol?: number;
};

// Lo que recibe cada escena
export type EscenaProps = { dur: number; beats: Record<string, number>; p: Record<string, any>; preset: Preset; fps: number };
