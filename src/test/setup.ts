import { fakeBrowser } from 'wxt/testing';
import { beforeEach } from 'vitest';

// Reset semua browser API mock sebelum setiap test
beforeEach(() => {
  fakeBrowser.reset();
});
