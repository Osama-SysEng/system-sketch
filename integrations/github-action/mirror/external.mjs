import { fail } from '../core/index.mjs';

export function importExternal() {
  fail('external/unsupported', 'External diagnostics are unsupported by systemsketch-action.');
}
