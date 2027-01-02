/** @jsxRuntime automatic @jsxImportSource ./natural-jsx */
// Mesa de negociación que llevan las personas en pose «mesa».
import React from 'react';
import { Bandera } from './banderas';

export const MesaNegociacion: React.FC<{ fi: { pais: string } }> = ({ fi }) => (
  <g>
    <rect x={-360} y={378} width={720} height={182} fill="#5C3B22" />
    <rect x={-360} y={360} width={720} height={30} rx={6} fill="#7A5232" />
    <rect x={-300} y={366} width={190} height={12} rx={3} fill="#FBFAF6" transform="rotate(-4 -205 372)" />
    <rect x={-290} y={352} width={170} height={12} rx={3} fill="#E9E5DA" transform="rotate(-8 -205 358)" />
    <g transform="translate(240 320)"><rect x={-26} y={-60} width={52} height={86} rx={8} fill="rgba(200,225,245,.55)" stroke="#9FB8CC" strokeWidth={3} /><rect x={-22} y={-20} width={44} height={42} rx={6} fill="rgba(140,190,230,.45)" /></g>
    <path d="M150 368 Q150 300 110 270" stroke="#2A2E38" strokeWidth={6} fill="none" /><rect x={92} y={250} width={22} height={36} rx={11} fill="#2A2E38" transform="rotate(-40 103 268)" />
    <g transform="translate(-120 396)"><path d="M0 0 L240 0 L220 70 L20 70 Z" fill="#F7F5EE" /><path d="M0 0 L240 0 L236 14 L4 14 Z" fill="#D9D4C6" /></g>
    <g transform="translate(-330 300)"><rect x={0} y={0} width={6} height={70} fill="#8E97A6" /><Bandera pais={fi.pais} w={66} x={6} y={0} /></g>
  </g>
);
