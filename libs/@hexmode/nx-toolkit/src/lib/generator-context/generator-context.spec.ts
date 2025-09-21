import { GeneratorContext } from './generator-context';

class TestClass {
  value: string;

  method() { /* empty */
  }
}

describe('GeneratorContext', () => {
  beforeEach(() => {
    // Reset singleton instance before each test
    (GeneratorContext as any).instance = undefined;
  });

  it('should create a new instance when getInstance is called', () => {
    const context1 = GeneratorContext.getInstance();
    const context2 = GeneratorContext.getInstance();

    expect(context1).toBeInstanceOf(GeneratorContext);
    expect(context1).toBe(context2);
  });

  it('should provide and inject instances correctly', () => {
    const context = GeneratorContext.getInstance();
    const mockInstance: TestClass = {
      value: 'test',
      method: jest.fn()
    };

    context.provide(TestClass, mockInstance);
    const injected = context.inject(TestClass);

    expect(injected).toBe(mockInstance);
  });

  it('should create new instance when provide is called without instance', () => {
    const context = GeneratorContext.getInstance();

    context.provide(TestClass);
    const injected = context.inject(TestClass);

    expect(injected).toBeInstanceOf(TestClass);
  });

  it('should throw TypeError when trying to inject unprovided type', () => {
    const context = GeneratorContext.getInstance();

    expect(() => context.inject(TestClass)).toThrow(TypeError);
  });
});
