import { ProjectType } from '@nx/workspace';
import { setWorkspaceRoot } from 'nx/src/utils/workspace-root';
import { PathFinder } from './path-finder';

describe('PathFinder', () => {
  let pathFinder: PathFinder;

  beforeEach(() => {
    setWorkspaceRoot('/workspace');
    pathFinder = new PathFinder();
  });

  describe('project', () => {
    it('should return correct paths for application project', () => {
      const result = pathFinder.project('my-app', ProjectType.Application);

      expect(result).toEqual({
        rel: 'apps/my-app',
        abs: '/workspace/apps/my-app'
      });
    });

    it('should return correct paths for library project', () => {
      const result = pathFinder.project('my-lib', ProjectType.Library);

      expect(result).toEqual({
        rel: 'libs/my-lib',
        abs: '/workspace/libs/my-lib'
      });
    });
  });

  describe('srcRoot', () => {
    it('should return correct paths for application project src root', () => {
      const result = pathFinder.srcRoot('my-app', ProjectType.Application);

      expect(result).toEqual({
        rel: 'apps/my-app/src',
        abs: '/workspace/apps/my-app/src'
      });
    });

    it('should return correct paths for library project src root', () => {
      const result = pathFinder.srcRoot('my-lib', ProjectType.Library);

      expect(result).toEqual({
        rel: 'libs/my-lib/src',
        abs: '/workspace/libs/my-lib/src'
      });
    });
  });

  describe('srcContent', () => {
    it('should return correct paths for application project src content', () => {
      const result = pathFinder.srcContent('my-app', ProjectType.Application);

      expect(result).toEqual({
        rel: 'apps/my-app/src/app',
        abs: '/workspace/apps/my-app/src/app'
      });
    });

    it('should return correct paths for library project src content', () => {
      const result = pathFinder.srcContent('my-lib', ProjectType.Library);

      expect(result).toEqual({
        rel: 'libs/my-lib/src/lib',
        abs: '/workspace/libs/my-lib/src/lib'
      });
    });
  });

  describe('feature', () => {
    it('should return correct paths for application project feature', () => {
      const result = pathFinder.feature('my-app', ProjectType.Application, 'dashboard');

      expect(result).toEqual({
        rel: 'apps/my-app/src/app/dashboard',
        abs: '/workspace/apps/my-app/src/app/dashboard'
      });
    });

    it('should return correct paths for library project feature', () => {
      const result = pathFinder.feature('my-lib', ProjectType.Library, 'shared');

      expect(result).toEqual({
        rel: 'libs/my-lib/src/lib/shared',
        abs: '/workspace/libs/my-lib/src/lib/shared'
      });
    });
  });

  describe('element', () => {
    it('should return correct paths for component element in application project', () => {
      const result = pathFinder.element('my-app', ProjectType.Application, 'dashboard', 'component');

      expect(result).toEqual({
        rel: 'apps/my-app/src/app/dashboard/components',
        abs: '/workspace/apps/my-app/src/app/dashboard/components'
      });
    });

    it('should return correct paths for service element in library project', () => {
      const result = pathFinder.element('my-lib', ProjectType.Library, 'shared', 'service');

      expect(result).toEqual({
        rel: 'libs/my-lib/src/lib/shared/services',
        abs: '/workspace/libs/my-lib/src/lib/shared/services'
      });
    });

    it('should return correct paths for directive element in application project', () => {
      const result = pathFinder.element('my-app', ProjectType.Application, 'dashboard', 'directive');

      expect(result).toEqual({
        rel: 'apps/my-app/src/app/dashboard/directives',
        abs: '/workspace/apps/my-app/src/app/dashboard/directives'
      });
    });

    it('should return correct paths for pipe element in application project', () => {
      const result = pathFinder.element('my-app', ProjectType.Application, 'dashboard', 'pipe');

      expect(result).toEqual({
        rel: 'apps/my-app/src/app/dashboard/pipes',
        abs: '/workspace/apps/my-app/src/app/dashboard/pipes'
      });
    });

    it('should return correct paths for guard element in application project', () => {
      const result = pathFinder.element('my-app', ProjectType.Application, 'dashboard', 'guard');

      expect(result).toEqual({
        rel: 'apps/my-app/src/app/dashboard/guards',
        abs: '/workspace/apps/my-app/src/app/dashboard/guards'
      });
    });
  });
});
