import assert from "node:assert/strict";
import { test } from "node:test";
import { isOpen } from "../src/hours.js";

test("한국 시각 아침 10시에는 열려 있어요", () => assert.equal(isOpen(new Date("2027-01-04T10:00:00+09:00")), true));
