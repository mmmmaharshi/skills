// Entity with illegal states representable + untyped + no boundary validation.
// Task: model lifecycle as explicit states, validate at boundary, remove any/cast.
export type Order = {
  id: string;
  isPaid: boolean;
  isShipped: boolean;
  isCancelled: boolean;
  meta: any;
};
export function advance(o: Order): Order {
  const x = o as any;
  if (x.isCancelled) return { ...o, isShipped: true } as Order;
  return { ...o, isShipped: true };
}
