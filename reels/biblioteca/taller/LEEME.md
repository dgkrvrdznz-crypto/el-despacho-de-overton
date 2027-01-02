# Taller de la biblioteca real (encargo de Bitan, 2-01-2027)

Objetivo: que los recursos de los Reels parezcan fotografiados, sin perder función, colores ni proporciones. Cada pieza real conserva el **id** del dibujo SVG al que sustituye.

## Usarla en un Reel
- En el caso: `real: true` (ver `src/mapa/casos/muestra-real.tsx`). Todo `<Activo id=…>`, `Objeto` y `grandes` cuyo id esté en `src/biblioteca/real.json` sale en su versión real; lo que no esté, en dibujo. Sin `real: true` no cambia nada.
- Las imágenes viven en project-files `biblioteca-visual/real/<ID>.webp` (no en git). `mapa.mjs` las copia solo.
- No mezclar en el mismo plano una pieza real y un dibujo plano.
- Las piezas 3D son recreaciones: aviso «Objetos: recreación en 3D».

## Criterio visual común
| Qué | Norma |
|---|---|
| Luz | Ventana grande y cálida arriba a la izquierda, contra fría y estrecha a la derecha, ambiente HDRI bajo. En picado, la clave entra rasante para sacar textura |
| Cámara | 85 mm. Objetos de pie, 6-30° de altura; papeles y cosas planas, tumbados y vistos a 50-60° |
| Apoyo | Nada flota: todo toca el suelo (`apoya`) y lleva su propia sombra en el canal alfa |
| Color | AgX, contraste medio-alto, exposición -0,38. Colores base oscuros: la luz los aclara |
| Materiales | Siempre con rugosidad variable, suciedad en huecos y cantos gastados. Nada liso ni uniforme |
| Texto | Solo texto real (Carta de la ONU, Declaración Universal) y cabecera propia. Sin divisas, logos ni firmas de nadie |
| Banderas | Dibujo oficial completo (svg-country-flags, flag-icons, Commons). Nunca simplificar un escudo |
| Personas | NUNCA se generan ni se retocan: foto auténtica con licencia, o el dibujo de siempre |
| Sedes, salas, vehículos | Foto auténtica con autor y licencia en `real.json`; no se reconstruyen de memoria |

## Rehacer o añadir piezas
```
python3 -m venv v && v/bin/pip install bpy pillow numpy opencv-python-headless
export TALLER=/ruta/de/trabajo        # fuentes, texturas y salida
v/bin/python obj1.py MAZO             # ESC=.4 MUES=24 para probar; ESC=.75 MUES=24 para final
v/bin/python ban.py ES                # ban/ES.png es el dibujo plano
v/bin/python ico.py MAZO
```
`kit.py` tiene materiales, geometría, luz y cámara; cada objeto es una función. HDRI: `@pmndrs/assets` (Poly Haven, CC0). Mapas: Natural Earth. Planeta: NASA AS17-148-22727.
Con 4 procesadores, dos procesos de 2 hilos: un objeto tarda entre 1 y 2 minutos, y una bandera o un icono, menos de uno.

Se audita sobre fondo claro y sobre fondo marino. Se rechaza si parece plástico, si flota, si el color sale lavado o si hay un halo en el borde.
