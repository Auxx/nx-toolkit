import { createTreeWithEmptyWorkspace } from '@nx/devkit/testing';
import { Tree, readProjectConfiguration } from '@nx/devkit';

import { appGenerator } from './app';
import { AppGeneratorSchema } from './app.schema';

describe('app generator', () => {
  let tree: Tree;
  const options: AppGeneratorSchema = { name: 'test', port: 4200, prefix: 'app' };

  beforeEach(() => {
    tree = createTreeWithEmptyWorkspace();
  });

  it('should run successfully', async () => {
    await appGenerator(tree, options);
    const config = readProjectConfiguration(tree, 'test');
    expect(config).toBeDefined();
  });
});
