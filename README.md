# Game Recommendations

Página web estática con mis recomendaciones de videojuegos, armada con HTML, CSS y JavaScript puro.

## Ver página en vivo

- **Link:** https://yuubunt.github.io/prueba-de-pagina-web/

> **Importante:** recuerda subir tus imágenes dentro de la carpeta `img/` para que se muestren las portadas (mientras falten, aparece un recuadro con el nombre del juego).

---

## Cómo agregar un juego nuevo (fácil y rápido)

Ya no hace falta tocar `index.html` ni copiar bloques largos de código. Solo haz esto:

1. **Sube la imagen** del juego a la carpeta `img/` (por ejemplo: `img/hollow-knight.png`).
   - *Consejo:* en GitHub Pages usa nombres **en minúsculas y sin espacios** (ej: `hollow-knight.png` en vez de `Hollow Knight.png`).
2. **Abre `juegos.js`**, ve hasta el final de la lista (justo antes de `];`), copia y pega este bloque:

```js
    {
        titulo: "Nombre del Juego",
        imagen: "img/hollow-knight.png",
        descripcion: `
            Primer párrafo de tu reseña.

            Segundo párrafo opcional (deja una línea en blanco).
            También puedes poner texto en **negrita** así.
        `
    },
```

3. **Guarda el commit** en GitHub y en ~1 minuto se actualiza solo en la web.

> No olvides la coma `,` entre un juego y el siguiente.

---

## Cambiar de 3 a 4 columnas

Abre `styles.css` y en las primeras líneas cambia el número en `--grid-cols`:

```css
:root {
    --grid-cols: 3; /* cámbialo a 4 si prefieres 4 columnas */
}
```

---

## Estructura del proyecto

- `index.html` — Estructura principal y modal único reutilizable.
- `styles.css` — Estilos (fondo `#bcddbd`, doble sombra, línea negra, barra de título y modal oscuro).
- `juegos.js` — **Aquí se agregan, editan o borran los juegos.**
- `main.js` — Genera las tarjetas automáticamente desde `juegos.js` y controla el modal (`ESC` o clic afuera para cerrar).
- `img/` — Carpeta para las portadas de cada juego.
