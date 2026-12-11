# Políticas de desarrollo — ReinierTutoriales.github.io

Reglas obligatorias para cualquier agente (humano o de IA) que trabaje en este repositorio. Leerlas antes de tocar nada. Complementan (no sustituyen) a `README.md`, `docs/AUDIT.md`, `docs/SEO.md` y `docs/PERFORMANCE.md`.

## 1. Ramas

- No crear, pushear ni referenciar ramas cuyo nombre contenga nombres de IA, modelos, herramientas o identidades que no sean del dueño.
- Prohibido: `claude-*`, `gpt-*`, `grok-*`, `ai-*`, `agent-*`, `copilot-*`, `cursor-*` y similares.
- Única rama permanente de desarrollo: `ReinierTutoriales/development`. `main` queda reservada para publicación validada. No crear ramas adicionales para cambios ordinarios; reutilizar la rama de desarrollo y abrir un PR hacia main cuando corresponda. No habilitar bots que creen ramas, commits o PR. Las auditorías automatizadas serán de solo lectura; las actualizaciones se integrarán mediante la cuenta autenticada del propietario.

## 2. Autoría y firmas

- Los commits de mantenimiento propios deben realizarse exclusivamente mediante la cuenta autenticada del propietario (`ReinierTutoriales`), sin incorporar commits de bots ni falsificar firmas o autorías. Conservar las atribuciones y licencias legítimas de terceros.
- Prohibido poner nombres de IA, herramientas o terceros en mensajes de commit, trailers (`Signed-off-by`, `Co-authored-by`) o metadatos.
- Los mensajes de commit describen el cambio de forma factual. No atribuyen el trabajo a un agente.

## 3. Verificar antes de escribir

- Leer el código, tests, contratos y documentación relevantes **antes** de proponer o escribir cualquier cambio.
- No escribir código, comentarios ni documentación por el hecho de escribir.
- Cada línea añadida debe ser el cambio mínimo que resuelve una necesidad demostrada y debe ser rastreable al código existente o a una asunción mínima explícitamente marcada.
- Si algo no está claro, decirlo abiertamente en lugar de inventar comportamiento.

## 4. Documentación

- Actualizar o crear documentación solo cuando refleje el comportamiento actual verificado.
- No inventar APIs, políticas, garantías ni planes futuros.
- Preferir editar docs existentes antes que crear archivos nuevos.
- Mantener la documentación corta, precisa y coherente con el código y los tests.

## 5. Código óptimo

- Preferir la solución más simple y correcta que respete el estilo y los patrones existentes.
- Evitar refactors especulativos, helpers no usados, abstracciones extra o cambios sin beneficio medido.
- Un cambio no está completo hasta que se haya verificado contra tests y contratos existentes.

## 6. Prioridades de producto de este repositorio

- Portfolio del desarrollador independiente: identidad, VireoFlux TV, VelocityCopy, VireoLumaTV y RepartoCopier, tecnologías reales y documentación de cada proyecto. Las rutas históricas no forman parte de la navegación ni del índice de búsqueda. Evitar la apariencia de tienda, textos promocionales genéricos, métricas inventadas y duplicación de contenido. Diseño sobrio, responsive y accesible; seguridad y rendimiento se evalúan conjuntamente.

- HTML prerenderizado completo mediante `adapter-static`; el contenido principal debe verse sin JavaScript.
- Presupuestos: 112 KiB de JS precargado por ruta y 200 KiB de bundle global de JS/CSS. `npm run size` lo informa.
- Solo los metadatos de la ruta actual llegan al cliente; fichas, JSON-LD y contenido editorial permanecen en módulos `.server.ts`.
- CSP con hashes, sin `unsafe-inline` ni `unsafe-eval`.
- Sin fuentes externas, analítica ni llamadas a GitHub desde el navegador.
- No inventar APIs ni comportamientos que no existan en el código o en la documentación oficial.
- No reclamar mejoras de rendimiento o SEO sin medirlas; registrar qué se validó (tests, build, CI) y qué queda pendiente.
- Distinguir proyectos propios / derivados / experimentales; no atribuir autorías ajenas al dueño ni publicar versiones o instaladores no verificados.
- `npm audit` debe reportar 0 vulnerabilidades; conservar versiones exactas.

## Verificación mínima antes de integrar

```sh
npm ci
npm run check
npm run build
npm test
```

`check` ejecuta svelte-check y TypeScript; `build` genera `build/` y la 404 estática; `test` ejecuta las 30 pruebas (19 de salida estática/service worker y 11 de componentes/datos). No versionar `build/`, `.svelte-kit/` ni `node_modules/`.