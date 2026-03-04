// ANSI color codes
const RESET = '\x1b[0m';
const GREEN = '\x1b[32m';
const RED = '\x1b[31m';
const CYAN = '\x1b[36m';
const YELLOW = '\x1b[33m';
const BOLD = '\x1b[1m';
const DIM = '\x1b[2m';

export function success(msg: string): void {
  console.log(`${GREEN}${msg}${RESET}`);
}

export function error(msg: string): void {
  console.error(`${RED}${msg}${RESET}`);
}

export function info(msg: string): void {
  console.log(`${CYAN}${msg}${RESET}`);
}

export function warn(msg: string): void {
  console.log(`${YELLOW}${msg}${RESET}`);
}

export function bold(msg: string): string {
  return `${BOLD}${msg}${RESET}`;
}

export function dim(msg: string): string {
  return `${DIM}${msg}${RESET}`;
}

export function printJson(data: unknown): void {
  console.log(JSON.stringify(data, null, 2));
}

/**
 * Print a left-padded table with headers.
 * columns: array of { header, key, width? }
 * rows: array of record objects
 */
export function printTable(
  columns: Array<{ header: string; key: string; width?: number }>,
  rows: Array<Record<string, unknown>>
): void {
  // Calculate column widths
  const widths = columns.map((col) => {
    const dataWidth = rows.reduce((max, row) => {
      const val = String(row[col.key] ?? '');
      return Math.max(max, val.length);
    }, 0);
    return col.width ?? Math.max(col.header.length, dataWidth);
  });

  // Print header
  const header = columns
    .map((col, i) => col.header.padEnd(widths[i]!))
    .join('  ');
  console.log(`  ${BOLD}${header}${RESET}`);

  // Print rows
  for (const row of rows) {
    const line = columns
      .map((col, i) => String(row[col.key] ?? '').padEnd(widths[i]!))
      .join('  ');
    console.log(`  ${line}`);
  }
}

// Spinner animation frames
const SPINNER_FRAMES = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];

export class Spinner {
  private frameIndex = 0;
  private timer: ReturnType<typeof setInterval> | null = null;
  private message: string;

  constructor(message: string) {
    this.message = message;
  }

  start(): void {
    process.stdout.write('\x1b[?25l'); // hide cursor
    this.timer = setInterval(() => {
      const frame = SPINNER_FRAMES[this.frameIndex % SPINNER_FRAMES.length]!;
      process.stdout.write(`\r${CYAN}${frame}${RESET} ${this.message}`);
      this.frameIndex++;
    }, 80);
  }

  update(message: string): void {
    this.message = message;
  }

  stop(finalMessage?: string): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    process.stdout.write('\r\x1b[K'); // clear line
    process.stdout.write('\x1b[?25h'); // show cursor
    if (finalMessage) {
      console.log(finalMessage);
    }
  }
}
