// Run from src/ with:
//  node readV5.ts ../lyrics.txt

import { open, type FileHandle } from "fs/promises";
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
  
  for await (const line of readLines(fileHandle)) {
    await fileHandleStdout.write(line);
    await waitFor(70);
  }
}


main(process.argv.slice(2)).catch(err => {
  console.error('Ooops', err);
  exit(1);
});


const NEWLINE = 0x0a; // '\n'
const CHUNK_SIZE = 1024;


async function* readLines(handle: FileHandle): AsyncGenerator<Uint8Array> {
  let leftover: Uint8Array = new Uint8Array(0);
  const chunk = new Uint8Array(CHUNK_SIZE);

  while (true) {
    const { bytesRead } = await handle.read(chunk, 0, CHUNK_SIZE, null);
    if (bytesRead === 0) {
      break; // EOF
    }

    // Combine leftover from previous chunk with the newly read bytes
    const data = new Uint8Array(leftover.length + bytesRead);
    data.set(leftover, 0);
    data.set(chunk.subarray(0, bytesRead), leftover.length);

    let start = 0;
    for (let i = 0; i < data.length; i++) {
      if (data[i] === NEWLINE) {
        yield data.subarray(start, i + 1); // line including the trailing \n
        start = i + 1;
      }
    }

    // Keep the remainder (partial line) for the next iteration
    leftover = data.subarray(start);
  }

  // Yield any trailing data that wasn't newline-terminated
  if (leftover.length > 0) {
    yield leftover;
  }
}