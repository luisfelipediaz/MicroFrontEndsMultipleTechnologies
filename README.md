# TaskFlow — Microfrontends Multi-Tecnología POC

POC de microfrontends que combina **React 18 + Vue 3 + Angular 17** en una sola aplicación usando Module Federation.

## Arquitectura

| App       | Framework    | Puerto | Build Tool                        |
|-----------|--------------|--------|-----------------------------------|
| shell     | React 18     | 5000   | Vite + @module-federation/vite    |
| mf-home   | React 18     | 5001   | Vite + @module-federation/vite    |
| mf-tasks  | Vue 3        | 5002   | Vite + @module-federation/vite    |
| mf-team   | Angular 17   | 5003   | Webpack + ngx-build-plus          |

## Arranque

### Instalar dependencias
```bash
pnpm install
```

### Opción A: Levantar todo en paralelo
> Angular requiere paso manual (ver Opción B).

```bash
pnpm dev
```

### Opción B: Arrancar cada app por separado (recomendado)

**Terminal 1 — mf-home (React):**
```bash
pnpm --filter mf-home dev
```

**Terminal 2 — mf-tasks (Vue):**
```bash
pnpm --filter mf-tasks dev
```

**Terminal 3 — mf-team (Angular):**
```bash
cd apps/mf-team && pnpm exec ng serve --port 5003
```

**Terminal 4 — shell:**
```bash
pnpm --filter shell dev
```

Abrir: [http://localhost:5000](http://localhost:5000)

## Verificación

1. `/home` → Dashboard React (mf-home)
2. `/tasks` → Tablero Kanban Vue 3 (mf-tasks)
3. `/team` → Grid de equipo Angular 17 (mf-team)

### Flujo de eventos cross-MF
1. En `/team` → click en un miembro → emite `member:selected`
2. Ir a `/tasks` → tareas filtradas por ese miembro
3. Cambiar estado de una tarea → emite `task:statusChanged`
4. Ir a `/home` → "Live Activity" muestra el cambio en tiempo real

## Patrón de integración

Los MFs de Vue y Angular **no exponen componentes React**. En su lugar exponen funciones `mount(container)` / `unmount(container)`. El shell usa `MicroFrontendWrapper.tsx` para gestionar el ciclo de vida:

```
shell (React) → lazy import → mount(div) → [Vue/Angular app]
                             ← unmount(div) ←
```

## Builds

```bash
# React + Vue (Vite)
pnpm --filter mf-home build
pnpm --filter mf-tasks build
pnpm --filter shell build

# Angular (Webpack)
cd apps/mf-team && pnpm exec ng build
```
