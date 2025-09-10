import { defmulti } from "../defmulti";

test("defmulti", () => {
  const merge = defmulti((content, increment) => {
    if (content === increment) return content;
    return "contradiction";
  });

  expect(merge(1, 2)).toBe("contradiction");
  expect(merge(undefined, undefined)).toBe(undefined);
  expect(merge(1, 1)).toBe(1);

  const isNothing = (x: unknown) => x === null || x === undefined;

  merge.add(
    (content, _increment) => content,
    (x) => !isNothing(x),
    isNothing
  );

  expect(merge(1, undefined)).toBe(1);
  expect(merge(undefined, 1)).toBe("contradiction");

  merge.add(
    (_content, increment) => increment,
    isNothing,
    (x) => !isNothing(x)
  );

  expect(merge(undefined, 1)).toBe(1);
});
