import assert from "node:assert/strict";
import { test } from "node:test";
import { pay } from "../src/Price.js";

test("3만 원이 안 되면 배송비 3000원을 더해요", () => assert.equal(pay(29000), 32000));
test("3만 원부터 배송비가 없어요", () => assert.equal(pay(30000), 30000));
