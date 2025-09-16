import { E2eTestRunner, UnitTestRunner } from '@nx/angular/generators';
import { Styles } from '@nx/angular/src/generators/utils/types';
import { Linter, LinterType } from '@nx/eslint';

// A copy of @nx/angular/src/generators/application/schema.d.ts as original is inaccessible
export interface NgAppSchema {
  directory: string;
  name?: string;
  addTailwind?: boolean;
  skipFormat?: boolean;
  inlineStyle?: boolean;
  inlineTemplate?: boolean;
  viewEncapsulation?: 'Emulated' | 'Native' | 'None';
  routing?: boolean;
  prefix?: string;
  style?: Styles;
  skipTests?: boolean;
  tags?: string;
  linter?: Linter | LinterType;
  unitTestRunner?: UnitTestRunner;
  e2eTestRunner?: E2eTestRunner;
  backendProject?: string;
  strict?: boolean;
  port?: number;
  setParserOptionsProject?: boolean;
  skipPackageJson?: boolean;
  standalone?: boolean;
  rootProject?: boolean;
  minimal?: boolean;
  bundler?: 'webpack' | 'esbuild' | 'rspack';
  ssr?: boolean;
  serverRouting?: boolean;
  nxCloudToken?: string;
  addPlugin?: boolean;
}

export interface AppGeneratorSchema {
  name: string;
  prefix: string;
  port: number;
}
