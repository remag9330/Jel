export type UnionOfType<TUnion, TType> = TUnion extends { type: TType }
  ? TUnion
  : never;
