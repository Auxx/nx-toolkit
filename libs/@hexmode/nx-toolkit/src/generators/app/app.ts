import { applicationGenerator, E2eTestRunner, UnitTestRunner } from '@nx/angular/generators';
import { removeDependenciesFromPackageJson, Tree } from '@nx/devkit';
import { ProjectType } from '@nx/workspace';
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

  removeDependenciesFromPackageJson(tree, [], [ 'prettier', 'eslint-config-prettier' ]);
  tree.delete('.prettierignore');
  tree.delete('.prettierrc');
  tree.delete(pathFinder.srcContent('nx-welcome.component.ts', ProjectType.Application).rel);

  // const projectRoot = `libs/${ options.name }`;
  // addProjectConfiguration(
  //   tree,
  //   options.name,
  //   {
  //     root: projectRoot,
  //     projectType: 'library',
  //     sourceRoot: `${ projectRoot }/src`,
  //     targets: {}
  //   }
  // );
  // generateFiles(tree, path.join(__dirname, 'files'), projectRoot, options);
  // await formatFiles(tree);

  return async () => {
    result();
  };
}

export default appGenerator;
