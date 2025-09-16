import { applicationGenerator, E2eTestRunner, UnitTestRunner } from '@nx/angular/generators';
import {
  addProjectConfiguration,
  formatFiles,
  generateFiles,
  removeDependenciesFromPackageJson,
  Tree
} from '@nx/devkit';
import * as path from 'path';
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
  const ngOptions = {
    ...defaultNgOptions(),
    directory: `apps/${options.name}`,
    prefix: options.prefix,
    port: options.port
  };

  const result = await applicationGenerator(tree, ngOptions);

  removeDependenciesFromPackageJson(tree, [], [ 'prettier', 'eslint-config-prettier' ]);
  tree.delete('.prettierignore');
  tree.delete('.prettierrc');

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
