const { parentPort } = require("worker_threads");

const { performance } = require(`perf_hooks`);

parentPort.on("message", (data) => {
    const { min, max } = data;

    let count = 0;
    let counteven = 0;
    let evenNum = 0;
    let evenSum = 0;

    const start = performance.now();

    for (let i = min; i <= max; i++) {
        if (i % 2 == 0) {
            evenNum += 1;
        }
    }

    for (let j = min; j <= max; j++) {
        if (j % 2 == 0) {
            counteven += j;
        }
        evenSum=counteven;
    }

    const end = performance.now();

    const duration = (end - start);
    parentPort.postMessage({evenSum, evenNum, count, counteven, duration });
});