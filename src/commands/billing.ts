import { exec } from 'child_process';
import { info } from '../lib/output.js';

const BILLING_URL = 'https://skillsrouter.sh/dashboard/billing';

export function billingCommand(): void {
  info(`Opening ${BILLING_URL} ...`);

  const platform = process.platform;
  let cmd: string;

  if (platform === 'darwin') {
    cmd = `open "${BILLING_URL}"`;
  } else if (platform === 'win32') {
    cmd = `start "${BILLING_URL}"`;
  } else {
    cmd = `xdg-open "${BILLING_URL}"`;
  }

  exec(cmd, (err) => {
    if (err) {
      console.log(`Visit: ${BILLING_URL}`);
    }
  });
}
