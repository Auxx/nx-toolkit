// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
interface Type<T> extends Function {
  new(): T;
}

export class GeneratorContext {
  private readonly providers = new Map<Type<unknown>, InstanceType<Type<unknown>>>();

  private constructor() { /* empty */
  }

  private static instance?: GeneratorContext;

  readonly inject = <T>(type: Type<T>): InstanceType<Type<T>> => {
    const found = this.providers.get(type);

    if (found !== undefined) {
      return found as InstanceType<Type<T>>;
    }

    throw new TypeError('No provider found!');
  };

  readonly provide = <T>(type: Type<T>, instance?: InstanceType<Type<T>>): void => {
    this.providers.set(type, instance !== undefined ? instance : new type());
  };

  static readonly getInstance = (): GeneratorContext => {
    GeneratorContext.instance ??= new GeneratorContext();

    return GeneratorContext.instance;
  };
}
