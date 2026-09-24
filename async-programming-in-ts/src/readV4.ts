// Run from src/ with:
//  node readV4.ts ../lyrics.txt

import { open, type FileHandle, type FileReadResult } from "fs/promises";
import { exit } from "process";


async function waitFor(ms: number): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    setTimeout(() => resolve(), ms);
  });
}


async function main(args: string[]) {
  if (args.length !== 1) {
    console.log('Missing file path argument');
    exit(1);
  }


  // Intercepts Ctrl + C
  process.on('SIGINT', () => {
    console.log('\nBye bye...\n');
    exit(0);
  });

  const fileHandleStdout = await open('/dev/stdout', 'w');

  const fileHandle = await open(args[0], 'r');
  let line: Uint8Array | null;
  while ((line = await readLine(fileHandle)) !== null) {
    await fileHandleStdout.write(line);
    await waitFor(70);
  }
}

main(process.argv.slice(2)).catch(err => {
  console.error('Ooops', err);
  exit(1);
});

const NEWLINE = 0x0a; // '\n'

async function readLine(fileHandle: FileHandle): Promise<Uint8Array | null> {
  const buffer = new Uint8Array(1);
  const bytes: number[] = [];

  let res: FileReadResult<Uint8Array<ArrayBuffer>>;
  do {
    res = await fileHandle.read(buffer);
    if (res.bytesRead !== 0) {
      bytes.push(buffer[0]);
    }
  } while (res.bytesRead !== 0 && buffer[0] !== NEWLINE);

  if (bytes.length === 0) {
    return null;
  }
  return new Uint8Array(bytes);
}
