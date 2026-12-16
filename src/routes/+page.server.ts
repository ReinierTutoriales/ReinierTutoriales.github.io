import { projects } from '#lib/catalog.js';
import { projectEditorial } from '#lib/project-editorial.server.js';
import type { ProjectRepo } from '#lib/project-paths.js';

export function load() {
  return {
    portfolio: projects.filter(project => project.primary).map(project => ({
      project,
      release: projectEditorial[project.repo as ProjectRepo].release
    }))
  };
}
