export type RangeType<N extends number, Result extends number[] = []> = 
  Result['length'] extends N ? Result[number] : RangeType<N, [...Result, Result['length']]>;

export type NumericRange<Min extends number, Max extends number> = 
  Exclude<RangeType<Max>, RangeType<Min>> | Min;