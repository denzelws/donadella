import { readFileSync } from 'node:fs';
import path from 'node:path';
import { pendingConfigKeys, readPendingConfig } from './pending-config';

describe('readPendingConfig', () => {
  it('reads pending values only from the environment', () => {
    const config = readPendingConfig({
      TOKEN_ATTEMPT_LIMIT: 'from-env',
    });

    expect(config.TOKEN_ATTEMPT_LIMIT).toBe('from-env');
    expect(config.GOOGLE_ALLOWED_EMAIL).toBeUndefined();
    expect(pendingConfigKeys()).toContain('PHOTO_RETENTION_DAYS');
  });

  it('keeps pending keys empty in the committed example file', () => {
    const example = readFileSync(
      path.join(__dirname, '../../.env.example'),
      'utf8',
    );

    for (const key of pendingConfigKeys()) {
      expect(example).toMatch(new RegExp(`^${key}=$`, 'm'));
    }
  });
});
