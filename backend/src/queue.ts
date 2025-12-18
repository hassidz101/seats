type Job<T> = () => Promise<T>;
const queue: Job<any>[] = [];
let processing = false;

export function enqueue<T>(job: Job<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    queue.push(async () => {
      try {
        resolve(await job());
      } catch (e) {
        reject(e);
      }
    });
    processQueue();
  });
}

async function processQueue() {
  if (processing) return;
  processing = true;
  while (queue.length) {
    const job = queue.shift();
    if (job) await job();
  }
  processing = false;
}
