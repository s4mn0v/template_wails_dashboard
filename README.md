# Wails Dashboard Template

Desktop template built with Wails v3 + Vue 3: responsive layout, 14 themes, guided tour and example blocks.
This is the version with left and right sidebars. A header-only version (no sidebars) lives in the `sidebars-less` branch.
Comes ready with Go skills for Claude Code, CodeGraph and Ponytail.

Follow the steps in order. Each step is done only once.

---

## Step 1. Install the tools

Tested versions (or newer):

| Tool | Version | How to install |
|---|---|---|
| Go | 1.26+ | https://go.dev/dl/ |
| Node.js | 22 LTS+ | https://nodejs.org/ |
| Wails CLI | v3.0.0 | `go install github.com/wailsapp/wails/v3/cmd/wails3@latest` |
| Claude Code | 2.1+ | `curl -fsSL https://claude.ai/install.sh \| bash` |
| CodeGraph | 1.6+ | `npm install -g @colbymchenry/codegraph` |

Check that everything responds:

```sh
go version
node -v
wails3 version
claude --version
codegraph --version
```

If `wails3` is not found, add Go to your PATH: `export PATH="$PATH:$(go env GOPATH)/bin"`.

On Linux, Wails also needs GTK and WebKit. Run `wails3 doctor` and it tells you what is missing.

---

## Step 2. Download the template with your project name

Replace `my-app` with your project name:

```sh
git clone --depth 1 https://github.com/s4mn0v/template_wails_dashboard.git my-app
cd my-app
rm -rf .git
git init
```

For the version without sidebars, add `--branch sidebars-less` to the clone command:

```sh
git clone --depth 1 --branch sidebars-less https://github.com/s4mn0v/template_wails_dashboard.git my-app
```

---

## Step 3. Set your name, author and version

1. Open `build/config.yml` and edit the `info` block:

   ```yaml
   info:
     companyName: "Your Name"
     productName: "My App"
     productIdentifier: "com.yourname.myapp"
     description: "What your app does"
     copyright: "(c) 2026, Your Name"
     version: "1.0.0"
   ```

2. Open `main.go` and change this line (it is the folder where settings are saved):

   ```go
   const appName = "my-app"
   ```

3. Regenerate the icons and metadata for each operating system with that data:

   ```sh
   wails3 task common:update:build-assets
   ```

Do not change `module changeme` in `go.mod`: the frontend imports the bindings from that path.

---

## Step 4. Run the app

```sh
cd frontend && npm install && cd ..
wails3 dev
```

The window opens and reloads by itself when you save changes.

To build the final executable:

```sh
wails3 build
```

It ends up in the `bin/` folder.

---

## Step 5. Enable CodeGraph (the code map for Claude)

Inside the project folder:

```sh
codegraph init
claude mcp add codegraph -- codegraph serve --mcp
```

- `codegraph init` creates the index in `.codegraph/` (it is local, not pushed to git).
- `claude mcp add` connects CodeGraph to Claude Code.

---

## Step 6. Open Claude Code and load the skills

```sh
claude
```

The Go skills already come in `.claude/skills/`, you do not need to install anything:

- `golang-design-patterns`
- `golang-code-style`
- `golang-security`
- `golang-performance`

Important: they only activate after Claude reads a `.go` file. Ask it first:

```
Read main.go
```

Then use them, for example: `/golang-design-patterns review themeservice.go`.

To update them or add other skills from the same collection:

```sh
npx skills add https://github.com/samber/cc-skills-golang --skill golang-testing
```

---

## Step 7. Install Ponytail

Ponytail makes Claude write the smallest change that solves the task. Inside Claude Code type:

```
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail
```

Restart Claude Code (`/exit` and `claude` again). Useful commands:

- `/ponytail full` normal level (default)
- `/ponytail-help` list of commands
- `normal mode` to turn it off

---

## Final check

Ask Claude:

```
Do you have the skills and codegraph loaded?
```

If it says yes, everything is ready.

---

## Structure

- `main.go` app startup and window
- `themeservice.go` saves the chosen theme
- `frontend/src/components/` layout, sidebars, header, tour and blocks
- `frontend/src/themes/` theme catalog
- `build/` configuration and icons per operating system

Wails documentation: https://v3.wails.io/

---

## Skills
For activate the skills, for specific context, add the following comment in the skills markdown file:
```yaml
paths:
  - "**/*.go"
```