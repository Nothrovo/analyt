import { fakeBrowser } from 'wxt/testing';
import { describe, it, expect } from 'vitest';

describe('Test setup validation', () => {
  it('fakeBrowser should be available', () => {
    expect(fakeBrowser.runtime).toBeDefined();
  });

  it('fakeBrowser.storage should be mockable', async () => {
    await fakeBrowser.storage.local.set({ key: 'value' });
    const result = await fakeBrowser.storage.local.get('key');
    expect(result).toEqual({ key: 'value' });
  });
});
