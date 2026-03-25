import '@testing-library/jest-dom'

// jsdom does not implement ResizeObserver — polyfill for tests
if (typeof ResizeObserver === 'undefined') {
  global.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
}
