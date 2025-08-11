const { Worker } = require("worker_threads");

const [, , minStr, maxStr] = process.argv;
const min = Number(minStr);
const max = Number(maxStr);

const worker = new Worker("./worker.js");

worker.postMessage({min,max});

worker.on("message", (result) => {
  console.log(`${result.evenNum} even numbers I found ${min} to ${max}`);
  console.log(`The total sum is: ${result.evenSum}`);
  console.log(`The total time is: ${result.duration} ms`);
});