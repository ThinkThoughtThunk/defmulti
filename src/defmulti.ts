export function defmulti(defaultImpl: (...args: any[]) => any) {
  const impls: [(...args: any[]) => any, ((...args: any[]) => boolean)[]][] =
    [];

  const f = (...args: any[]) => {
    // Reverse the impls array so that handlers added later take precedence
    const handler = impls.toReversed().reduce((handler, [impl, predicates]) => {
      if (predicates.length !== args.length) return handler;
      if (predicates.every((p, i) => p(args[i]))) return impl;
      return handler;
    }, defaultImpl);

    return handler(...args);
  };

  f.add = function add(impl, ...predicates) {
    if (predicates.length === 0) {
      return;
    }

    impls.push([impl, predicates]);
  };

  f.setDefault = (impl) => {
    defaultImpl = impl;
  };

  return f;
}
