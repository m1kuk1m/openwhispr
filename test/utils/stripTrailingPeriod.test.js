const test = require("node:test");
const assert = require("node:assert/strict");

const { stripTrailingPeriod } = require("../../src/utils/stripTrailingPeriod.ts");

test("strips a single trailing full stop across Chinese, Japanese, English, and other scripts", () => {
  assert.equal(stripTrailingPeriod("今天天气真好。"), "今天天气真好");
  assert.equal(stripTrailingPeriod("今日はいい天気ですね。"), "今日はいい天気ですね");
  assert.equal(stripTrailingPeriod("今日はいい天気ですね｡"), "今日はいい天気ですね");
  assert.equal(stripTrailingPeriod("Hello world."), "Hello world");
  assert.equal(stripTrailingPeriod("Hello world ."), "Hello world");
  assert.equal(stripTrailingPeriod("测试全角点．"), "测试全角点");
  assert.equal(stripTrailingPeriod("नमस्ते।"), "नमस्ते");
  assert.equal(stripTrailingPeriod("سلام۔"), "سلام");
});

test("keeps internal sentence periods and removes only the final period", () => {
  assert.equal(stripTrailingPeriod("第一句。第二句。"), "第一句。第二句");
  assert.equal(stripTrailingPeriod("今日は晴れです。明日も晴れです。"), "今日は晴れです。明日も晴れです");
  assert.equal(
    stripTrailingPeriod("First sentence. Second sentence."),
    "First sentence. Second sentence"
  );
});

test("preserves ellipses, question marks, exclamation marks, and non-period endings", () => {
  assert.equal(stripTrailingPeriod("Wait..."), "Wait...");
  assert.equal(stripTrailingPeriod("好吧..."), "好吧...");
  assert.equal(stripTrailingPeriod("好吧。。。"), "好吧。。。");
  assert.equal(stripTrailingPeriod("そうですね……"), "そうですね……");
  assert.equal(stripTrailingPeriod("Are you ready?"), "Are you ready?");
  assert.equal(stripTrailingPeriod("真的吗？"), "真的吗？");
  assert.equal(stripTrailingPeriod("すごい！"), "すごい！");
  assert.equal(stripTrailingPeriod("Nice!"), "Nice!");
  assert.equal(stripTrailingPeriod("No trailing punctuation"), "No trailing punctuation");
});

test("preserves common English abbreviations and dotted acronyms", () => {
  assert.equal(stripTrailingPeriod("Bring apples, oranges, etc."), "Bring apples, oranges, etc.");
  assert.equal(stripTrailingPeriod("See example, e.g."), "See example, e.g.");
  assert.equal(stripTrailingPeriod("She lives in the U.S."), "She lives in the U.S.");
  assert.equal(stripTrailingPeriod("Talk to Dr."), "Talk to Dr.");
  assert.equal(stripTrailingPeriod("Meet at 9 a.m."), "Meet at 9 a.m.");
  assert.equal(stripTrailingPeriod("She earned a Ph.D."), "She earned a Ph.D.");
});

test("guards empty, whitespace-only, and standalone-period inputs", () => {
  assert.equal(stripTrailingPeriod(""), "");
  assert.equal(stripTrailingPeriod("   "), "   ");
  assert.equal(stripTrailingPeriod("."), ".");
  assert.equal(stripTrailingPeriod("。"), "。");
  assert.equal(stripTrailingPeriod("Hello world. "), "Hello world ");
});
