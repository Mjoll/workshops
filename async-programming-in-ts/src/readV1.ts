// Run from src/ with:
//  node readV1.ts ../lyrics.txt

import { openSync, readSync, writeSync } from "fs";
import { exit } from "process";


function waitFor(ms: number) {
  const limit = new Date().getTime() + ms;
  while (new Date().getTime() < limit) {}
}


function main(args: string[]) {
  if (args.length !== 1) {
    console.log('Missing file path argument');
    exit(1);
  }


  // Uncomment the following code to intercepts Ctrl + C
  /*process.on('SIGINT', () => {
    console.log('\nBye bye...\n');
    exit(0);
  });*/

  const buffer = new Uint8Array(1);
  const fd = openSync(args[0], 'r');
  while (readSync(fd, buffer) !== 0) {
    writeSync(1, buffer);
    waitFor(1);
  }
}

main(process.argv.slice(2));

