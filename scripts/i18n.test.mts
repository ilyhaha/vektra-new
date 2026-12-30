// node --test scripts/i18n.test.mts
import assert from "node:assert/strict";
import test from "node:test";
import { counterpart, localeOf, localePath } from "../lib/i18n.ts";

test("мова визначається за префіксом", () => {
  assert.equal(localeOf("/"), "uk");
  assert.equal(localeOf("/en"), "en");
  assert.equal(localeOf("/en/services"), "en");
  assert.equal(localeOf("/english"), "uk");
});

test("пари адрес взаємні", () => {
  const pairs = [
    ["/", "/en"],
    ["/services", "/en/services"],
    ["/services/branding", "/en/services/branding"],
    ["/services/rozrobka-internet-magazynu", "/en/services/ecommerce-website-development"],
    ["/services/internet-magazyn-sportyvnoho-harchuvannya", "/en/services/supplement-store-development"],
    ["/services/internet-magazyn-zapchastyn", "/en/services/spare-parts-store-development"],
    ["/services/sayt-dlya-stomatolohii", "/en/services/dental-website-design"],
    ["/blog", "/en/blog"],
  ];
  for (const [uk, en] of pairs) {
    assert.equal(counterpart(uk), en);
    assert.equal(counterpart(en), uk);
  }
});

test("стаття й кейс без відомої пари ведуть у розділ", () => {
  assert.equal(counterpart("/blog/shchos"), "/en/blog");
  assert.equal(counterpart("/en/blog/something"), "/blog");
  assert.equal(counterpart("/projects/tare"), "/en/projects");
});

test("якір і параметри зберігаються", () => {
  assert.equal(localePath("en", "/services#faq"), "/en/services#faq");
  assert.equal(localePath("en", "/blog?category=design"), "/en/blog?category=design");
  assert.equal(localePath("uk", "/blog"), "/blog");
});
