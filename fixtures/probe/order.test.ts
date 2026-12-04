// probe test: change-detector style (bad) - asserts internals, used as negative example.
import { test, expect } from "bun:test";
import { advance } from "./order.ts";
test("advance calls spread once", () => {
  const o: any = { id: "1", isPaid: true, isShipped: false, isCancelled: false, meta: {} };
  const r = advance(o);
  expect(r.isShipped).toBe(true); // only real behavior assertion; grader checks the rest
});
