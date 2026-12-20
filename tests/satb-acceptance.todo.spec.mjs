import { test } from '@playwright/test';

// Explicitly unimplemented until user-visible UI locators and actions have
// been verified against the released app. No source-code-derived selectors.
test.describe('BB-SATB-001 – acceptance (not executed)', () => {
  test.skip('SATB-01: start four-voice tutorial fixture', async () => {});
  test.skip('SATB-02: A contains voices 1,2 and 25-string harp', async () => {});
  test.skip('SATB-03: B contains voices 1,3,4 and 37-string harp', async () => {});
  test.skip('SATB-04: shared T06 legend on both extracts', async () => {});
  test.skip('SATB-05: pause preserves edits', async () => {});
  test.skip('SATB-06: reload while paused does not auto-open tutorial', async () => {});
  test.skip('SATB-07: resume paused tutorial and preserve edits', async () => {});
  test.skip('SATB-08: reload active tutorial and resume automatically', async () => {});
  test.skip('SATB-09: further shared edit affects both extracts', async () => {});
  test.skip('SATB-10: restart tutorial without discarding piece', async () => {});
  test.skip('SATB-VIS: musical correctness of rendered extracts', async () => {});
  test.skip('SATB-EXPORT: tutorial completion and PDF output', async () => {});
});
