// Run from src/ with:
//  node readV2.ts ../lyrics.txt

import { open, read, write } from "fs";
import { exit } from "process";


function readWithCallback(fd: number, buffer: Uint8Array) {
  read(fd, buffer, (err, bytesRead, buffer) => {
    if (bytesRead === 0) {
      return;
    }
    write(1, buffer, () => {
      setTimeout(() => {
        readWithCallback(fd, buffer);
      }, 1);
    });
  });
}


function main(args: string[]) {
  if (args.length !== 1) {
    console.log('Missing file path argument');
    exit(1);
  }

  process.on('SIGINT', () => {
    console.log('\nBye bye...\n');
    exit(0);
  });

  const buffer = new Uint8Array(1);
  open(args[0], 'r', 0x666, (err: Error | null, fd: number) => {
    if (err === null) {
      readWithCallback(fd, buffer);
    }
  });
}

main(process.argv.slice(2));

