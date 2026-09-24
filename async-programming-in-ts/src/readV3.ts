// Run from src/ with:
//  node readV3.ts ../lyrics.txt

import { open } from "fs/promises";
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

  const buffer = new Uint8Array(1);
  const fileHandle = await open(args[0], 'r');
  while ((await fileHandle.read(buffer)).bytesRead !== 0) {
    await fileHandleStdout.write(buffer);
    await waitFor(1);
  }
}

main(process.argv.slice(2)).catch(err => {
  console.error('Ooops', err);
  exit(1);
});

