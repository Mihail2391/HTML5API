function isPrime(x) {
  if (x < 2) return false;
  if (x === 2) return true;
  if (x % 2 === 0) return false;
  const r = Math.floor(Math.sqrt(x));
  for (let i = 3; i <= r; i += 2) {
    if (x % i === 0) return false;
  }
  return true;
}

function countPrimes(n) {
  let count = 0;
  const step = Math.max(1, Math.floor(n / 50));
  for (let i = 2; i <= n; i++) {
    if (isPrime(i)) count++;
    if (i % step === 0) {
      const p = Math.min(99, Math.floor((i / n) * 100));
      postMessage({ type: "progress", value: p });
    }
  }
  return count;
}

function fib(n) {
  let a = 0n, b = 1n;
  for (let i = 0; i < n; i++) {
    const t = a + b;
    a = b;
    b = t;
    if (i % Math.max(1, Math.floor(n / 50)) === 0) {
      const p = Math.min(99, Math.floor((i / n) * 100));
      postMessage({ type: "progress", value: p });
    }
  }
  return a.toString();
}

onmessage = (e) => {
  try {
    const task = e.data && e.data.task;
    const n = Number(e.data && e.data.n);
    if (!Number.isFinite(n) || n < 1) {
      postMessage({ type: "error", value: "bad n" });
      return;
    }

    if (task === "primes") {
      const val = countPrimes(Math.floor(n));
      postMessage({ type: "result", value: val });
      return;
    }

    if (task === "fib") {
      const nn = Math.min(200000, Math.floor(n));
      const val = fib(nn);
      postMessage({ type: "result", value: val });
      return;
    }

    postMessage({ type: "error", value: "unknown task" });
  } catch (err) {
    postMessage({ type: "error", value: String(err && err.message ? err.message : err) });
  }
};
