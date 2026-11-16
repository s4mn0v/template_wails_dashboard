# Wails Dashboard Template

Plantilla de escritorio con Wails v3 + Vue 3: layout responsive, 14 temas, guía interactiva y bloques de ejemplo.
Trae preparadas las skills de Go para Claude Code, CodeGraph y Ponytail.

Sigue los pasos en orden. Cada paso se hace una sola vez.

---

## Paso 1. Instala las herramientas

Versiones probadas (o más nuevas):

| Herramienta | Versión | Cómo instalarla |
|---|---|---|
| Go | 1.26+ | https://go.dev/dl/ |
| Node.js | 22 LTS+ | https://nodejs.org/ |
| Wails CLI | v3.0.0 | `go install github.com/wailsapp/wails/v3/cmd/wails3@latest` |
| Claude Code | 2.1+ | `curl -fsSL https://claude.ai/install.sh \| bash` |
| CodeGraph | 1.6+ | `npm install -g @colbymchenry/codegraph` |

Comprueba que todo responde:

```sh
go version
node -v
wails3 version
claude --version
codegraph --version
```

Si `wails3` no se encuentra, agrega Go a tu PATH: `export PATH="$PATH:$(go env GOPATH)/bin"`.

En Linux, Wails también necesita GTK y WebKit. Ejecuta `wails3 doctor` y te dice qué falta.

---

## Paso 2. Descarga la plantilla con el nombre de tu proyecto

Cambia `mi-app` por el nombre de tu proyecto:

```sh
git clone --depth 1 https://github.com/s4mn0v/template_wails_dashboard.git mi-app
cd mi-app
rm -rf .git
git init
```

---

## Paso 3. Pon tu nombre, autor y versión

1. Abre `build/config.yml` y cambia el bloque `info`:

   ```yaml
   info:
     companyName: "Tu Nombre"
     productName: "Mi App"
     productIdentifier: "com.tunombre.miapp"
     description: "Lo que hace tu app"
     copyright: "(c) 2026, Tu Nombre"
     version: "1.0.0"
   ```

2. Abre `main.go` y cambia esta línea (es la carpeta donde se guardan los ajustes):

   ```go
   const appName = "mi-app"
   ```

3. Regenera los iconos y metadatos de cada sistema operativo con esos datos:

   ```sh
   wails3 task common:update:build-assets
   ```

No cambies `module changeme` en `go.mod`: el frontend importa los bindings desde esa ruta.

---

## Paso 4. Arranca la app

```sh
cd frontend && npm install && cd ..
wails3 dev
```

Se abre la ventana y se recarga sola cuando guardas cambios.

Para crear el ejecutable final:

```sh
wails3 build
```

Queda en la carpeta `bin/`.

---

## Paso 5. Activa CodeGraph (el mapa del código para Claude)

Dentro de la carpeta del proyecto:

```sh
codegraph init
claude mcp add codegraph -- codegraph serve --mcp
```

- `codegraph init` crea el índice en `.codegraph/` (es local, no se sube a git).
- `claude mcp add` conecta CodeGraph a Claude Code.

---

## Paso 6. Abre Claude Code y carga las skills

```sh
claude
```

Las skills de Go ya vienen en `.claude/skills/`, no tienes que instalar nada:

- `golang-design-patterns`
- `golang-code-style`
- `golang-security`
- `golang-performance`

Importante: se activan solo después de que Claude lea un archivo `.go`. Pídele primero:

```
Lee main.go
```

Y después úsalas, por ejemplo: `/golang-design-patterns revisa themeservice.go`.

Para actualizarlas o agregar otras skills de la misma colección:

```sh
npx skills add https://github.com/samber/cc-skills-golang --skill golang-testing
```

---

## Paso 7. Instala Ponytail

Ponytail hace que Claude escriba el cambio más pequeño que resuelve la tarea. Dentro de Claude Code escribe:

```
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail
```

Reinicia Claude Code (`/exit` y `claude` de nuevo). Comandos útiles:

- `/ponytail full` nivel normal (por defecto)
- `/ponytail-help` lista de comandos
- `normal mode` para apagarlo

---

## Comprobación final

Pregúntale a Claude:

```
Tienes cargadas las skills y el codegraph?
```

Si responde que sí, está todo listo.

---

## Estructura

- `main.go` arranque de la app y ventana
- `themeservice.go` guarda el tema elegido
- `frontend/src/components/` layout, sidebars, header, guía y bloques
- `frontend/src/themes/` catálogo de temas
- `build/` configuración e iconos por sistema operativo

Documentación de Wails: https://v3.wails.io/
