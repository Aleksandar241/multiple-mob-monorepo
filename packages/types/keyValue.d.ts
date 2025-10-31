export type KeyValue<T extends number | string | boolean | object = string> = {
  [key: string]: T;
};
