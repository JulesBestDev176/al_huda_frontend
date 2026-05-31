const fs = require('fs');
const path = require('path');

const cacheDir = path.resolve(__dirname, '..', '.next');

function sleep(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

for (let attempt = 1; attempt <= 5; attempt += 1) {
  try {
    fs.rmSync(cacheDir, { recursive: true, force: true, maxRetries: 3, retryDelay: 150 });
    if (attempt > 1) {
      console.log('[next-cache] cache nettoye apres nouvelle tentative');
    }
    process.exit(0);
  } catch (error) {
    if (attempt === 5) {
      console.error('[next-cache] impossible de supprimer .next');
      console.error(error);
      process.exit(1);
    }
    sleep(250);
  }
}
