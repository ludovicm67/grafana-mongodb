// Jest setup provided by Grafana scaffolding
import './.config/jest-setup';

// The scroll container of the Combobox used by the query editor observes the
// elements it holds, and jsdom has no ResizeObserver.
class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

global.ResizeObserver = global.ResizeObserver || NoopObserver;

// The dropdown list is virtualized, so it only renders the rows that fit in the
// visible area. jsdom reports every element as zero sized, which would render
// no row at all, so elements are given a size. The virtualizer reads the offset size
// of the rows and, since @tanstack/virtual-core 3.20, the client size of the list.
Object.defineProperty(HTMLElement.prototype, 'offsetHeight', { configurable: true, value: 600 });
Object.defineProperty(HTMLElement.prototype, 'offsetWidth', { configurable: true, value: 600 });
Object.defineProperty(Element.prototype, 'clientHeight', { configurable: true, value: 600 });
Object.defineProperty(Element.prototype, 'clientWidth', { configurable: true, value: 600 });
Element.prototype.getBoundingClientRect = function getBoundingClientRect() {
  return { width: 600, height: 600, top: 0, left: 0, bottom: 600, right: 600, x: 0, y: 0, toJSON: () => ({}) };
};
