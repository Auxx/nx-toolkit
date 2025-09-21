import { ProjectType } from '@nx/workspace';
import { joinPathFragments } from 'nx/src/utils/path';
import { workspaceRoot } from 'nx/src/utils/workspace-root';
import { GeneratorContext } from '../generator-context/generator-context';

export interface PathPair {
  rel: string;
  abs: string;
}

export type ElementType = 'component' | 'directive' | 'pipe' | 'service' | 'guard';

const projectLocations = {
  [ProjectType.Application]: 'apps',
  [ProjectType.Library]: 'libs'
};

const elementLocations: Record<ElementType, string> = {
  component: 'components',
  directive: 'directives',
  pipe: 'pipes',
  service: 'services',
  guard: 'guards'
};

export class PathFinder {
  project = (project: string, type: ProjectType): PathPair => {
    const result = joinPathFragments(projectLocations[type], project);

    return {
      rel: result,
      abs: joinPathFragments(workspaceRoot, result)
    };
  };

  srcRoot = (project: string, type: ProjectType): PathPair => {
    const result = this.project(project, type);
    const directory = 'src';

    return {
      rel: joinPathFragments(result.rel, directory),
      abs: joinPathFragments(result.abs, directory)
    };
  };

  srcContent = (project: string, type: ProjectType): PathPair => {
    const result = this.srcRoot(project, type);
    const directory = type === ProjectType.Application ? 'app' : 'lib';

    return {
      rel: joinPathFragments(result.rel, directory),
      abs: joinPathFragments(result.abs, directory)
    };
  };

  feature = (project: string, type: ProjectType, feature: string): PathPair => {
    const result = this.srcContent(project, type);

    return {
      rel: joinPathFragments(result.rel, feature),
      abs: joinPathFragments(result.abs, feature)
    };
  };

  element = (project: string, type: ProjectType, feature: string, elementType: ElementType): PathPair => {
    const result = this.feature(project, type, feature);
    const directory = elementLocations[elementType];

    return {
      rel: joinPathFragments(result.rel, directory),
      abs: joinPathFragments(result.abs, directory)
    };
  };
}

GeneratorContext.getInstance().provide(PathFinder);
