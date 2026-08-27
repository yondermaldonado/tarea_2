# 🧩 Tarea 2 — Sesión 1.7: Manipulación Avanzada del DOM

Laboratorio práctico para trabajar la **manipulación avanzada del DOM** en JavaScript puro: creación de elementos, inserción en distintas posiciones, reemplazo y eliminación de nodos, mediante un panel dinámico de equipos del Mundial.

Proyecto desarrollado con **HTML, CSS y JavaScript Vanilla**, sin frameworks ni dependencias externas.

## 📚 Contenido de la tarea

El ejercicio consiste en implementar en `js/main.js` las siguientes funciones:

- **`crearTarjetaEquipo(equipo)`**: crea dinámicamente un `<article>` con `document.createElement()`, agrega las clases `card-equipo` y `destacado` (según corresponda), genera los elementos internos (`h3`, `p`) con `textContent`, un botón de eliminar con su propio manejador de evento, y ensambla todo con `append()`.
- **`cargarEquipos()`**: usa `fetch("data/equipos.json")` para obtener los datos, limpia el contenedor con `replaceChildren()` y renderiza una tarjeta por cada equipo.
- **`agregarEquipoAlFinal()`** / **`agregarEquipoAlInicio()`**: agregan una tarjeta de prueba al final (`append()`) o al inicio (`prepend()`) de la lista.
- **`insertarAviso()`**: crea un elemento `<p>` de aviso y lo inserta antes del panel de equipos con `before()`.
- **`actualizarResumen()`**: cuenta las tarjetas actuales (`children.length`) y actualiza el resumen con `replaceChildren()`.
- **`reemplazarPrimeraTarjeta()`**: obtiene la primera tarjeta (`firstElementChild`) y la reemplaza por una nueva con `replaceWith()`.

## ✨ Funcionalidades de la interfaz

- **Cargar equipos JSON**: trae los equipos desde `data/equipos.json` y los muestra como tarjetas.
- **Agregar al final / al inicio**: inserta tarjetas de prueba en distintas posiciones de la lista.
- **Insertar aviso**: agrega un mensaje informativo antes del panel de equipos.
- **Actualizar resumen**: muestra el total de tarjetas actualmente en pantalla.
- **Reemplazar primera tarjeta**: sustituye la primera tarjeta de la lista por una nueva.
- **Eliminar tarjeta**: cada tarjeta incluye un botón para eliminarse a sí misma del DOM.

## 🛠️ Tecnologías utilizadas

- **HTML5** — estructura del panel dinámico.
- **CSS3** — estilos de la interfaz (`styles.css`).
- **JavaScript (ES6+)** — manipulación avanzada del DOM (`createElement`, `append`, `prepend`, `before`, `replaceWith`, `replaceChildren`) y consumo de datos con `fetch`/`async-await`.

## 📁 Estructura del proyecto

```
sesion-1-7-dom-avanzado-estudiantes/
├── index.html            # Panel dinámico de equipos
├── css/
│   └── styles.css        # Estilos de la interfaz
├── js/
│   └── main.js           # Lógica de manipulación del DOM
└── data/
    └── equipos.json      # Datos de los equipos (Mundial 2026)
```

## 🚀 Instalación y ejecución

Este proyecto usa `fetch()` para cargar `data/equipos.json`, por lo que **debe servirse desde un servidor local** (los navegadores bloquean `fetch` sobre el protocolo `file://`).

1. Clona el repositorio:
   ```bash
   git clone https://github.com/yondermaldonado/tarea_2.git
   cd tarea_2/sesion-1-7-dom-avanzado-estudiantes
   ```

2. Levanta un servidor local:
   ```bash
   # Con Python
   python3 -m http.server 8080

   # Con la extensión Live Server de VS Code
   # clic derecho sobre index.html > "Open with Live Server"
   ```

3. Abre `http://localhost:8080/index.html` en tu navegador.

## 👤 Autor

Yonder Daniel Maldonado Pabón

## 📄 Licencia

Este proyecto se distribuye con fines educativos. Puedes usarlo y adaptarlo libremente citando la fuente.
