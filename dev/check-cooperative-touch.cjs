// Run with: node dev/check-cooperative-touch.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('content/about/cooperative-touch.html', 'utf8');
function element() {
  return {
    events: {}, style: {}, scrollTop: 100,
    addEventListener(name, fn) { this.events[name] = fn; },
    setAttribute() {},
    getBoundingClientRect() { return { left: 0, top: 0, width: 200, height: 100 }; },
    scrollTo(options) { this.scrollTop = options.top; }
  };
}
const components = Object.fromEntries(['#journey-globe', '.travel-map', '.journey-timeline-shell', '.travel-list'].map(key => [key, element()]));
const hint = element();
vm.runInNewContext(source.match(/<script>([\s\S]*)<\/script>/)[1], {
  document: { createElement: () => hint, documentElement: { appendChild() {} }, querySelector: key => components[key] },
  window: { scrollX: 10, scrollY: 300 },
  setTimeout() {}, clearTimeout() {}
});
function event(ys) {
  return { touches: ys.map(clientY => ({ clientY })), prevented: false, preventDefault() { this.prevented = true; } };
}
for (const [selector, text] of [['#journey-globe', 'move the globe'], ['.travel-map', 'move the map'], ['.journey-timeline-shell', 'scroll the timeline'], ['.travel-list', 'scroll the table']]) {
  const el = components[selector], start = event([80]), move = event([60]);
  el.events.touchstart(start);
  el.events.touchmove(move);
  assert.equal(move.prevented, false, 'Single-finger swipe can scroll the page');
  assert.equal(hint.textContent, 'Use two fingers to ' + text);
  assert.equal(hint.style.left, '110px');
  assert.equal(hint.style.top, '350px', 'Hint is anchored at the component position in the page');
  if (selector.includes('timeline') || selector.includes('list')) {
    const twoStart = event([80, 100]), twoMove = event([60, 80]);
    el.events.touchstart(twoStart);
    el.events.touchmove(twoMove);
    assert.equal(twoStart.prevented, true);
    assert.equal(twoMove.prevented, true);
    assert.equal(el.scrollTop, 120, 'Two fingers scroll the component');
  }
}
console.log('Cooperative touch hints and list scrolling checks passed.');
