import { applicationGenerator, E2eTestRunner, UnitTestRunner } from '@nx/angular/generators';
import { generateFiles, removeDependenciesFromPackageJson, Tree } from '@nx/devkit';
import { ProjectType } from '@nx/workspace';
import { joinPathFragments } from 'nx/src/utils/path';
import { GeneratorContext } from '../../lib/generator-context/generator-context';
import { PathFinder } from '../../lib/path-finder/path-finder';
import { AppGeneratorSchema, NgAppSchema } from './app.schema';

const defaultNgOptions = (): Partial<NgAppSchema> => ({
  addTailwind: false,
  skipFormat: true,
  inlineStyle: false,
  inlineTemplate: false,
  routing: true,
  style: 'scss',
  skipTests: false,
  linter: 'eslint',
  unitTestRunner: UnitTestRunner.Jest,
  e2eTestRunner: E2eTestRunner.Playwright,
  strict: true,
  skipPackageJson: false,
  standalone: true,
  rootProject: false,
  minimal: false,
  bundler: 'esbuild',
  ssr: false
});

export async function appGenerator(tree: Tree, options: AppGeneratorSchema) {
  const context = GeneratorContext.getInstance();
  const pathFinder = context.inject(PathFinder);

  const ngOptions = {
    ...defaultNgOptions(),
    directory: pathFinder.project(options.name, ProjectType.Application).rel,
    prefix: options.prefix,
    port: options.port
  };

  const result = await applicationGenerator(tree, ngOptions);
  const srcContent = pathFinder.srcContent(options.name, ProjectType.Application).rel;

  removeDependenciesFromPackageJson(tree, [], [ 'prettier', 'eslint-config-prettier' ]);
  tree.delete('.prettierignore');
  tree.delete('.prettierrc');

  tree.delete(joinPathFragments(srcContent, 'app.config.ts'));
  tree.delete(joinPathFragments(srcContent, 'app.html'));
  tree.delete(joinPathFragments(srcContent, 'app.routes.ts'));
  tree.delete(joinPathFragments(srcContent, 'app.scss'));
  tree.delete(joinPathFragments(srcContent, 'app.spec.ts'));
  tree.delete(joinPathFragments(srcContent, 'app.ts'));
  tree.delete(joinPathFragments(srcContent, 'nx-welcome.ts'));

  generateFiles(tree, joinPathFragments(__dirname, 'files'), pathFinder.project(options.name, ProjectType.Application).rel, {});

  return async () => {
    result();
  };
}

export default appGenerator;
