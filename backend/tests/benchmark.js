import { performance, monitorEventLoopDelay } from "perf_hooks";
import app from "../src/app.js";
import { runUserCode } from "../src/integrations/execution/execution.service.js";

const runBenchmark = async () => {
  console.log("=================================================");
  console.log("   TALENT IQ BACKEND PERFORMANCE BENCHMARK");
  console.log("=================================================");

  // 1. Start ephemeral test server
  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}`;

  // 2. Start Event Loop Monitor
  const eld = monitorEventLoopDelay({ resolution: 20 });
  eld.enable();

  const initialMem = process.memoryUsage();

  // Helper to measure latency stats
  const benchmarkEndpoint = async (name, url, totalRequests = 200, concurrency = 10) => {
    const latencies = [];
    let errors = 0;

    const runBatch = async (batchSize) => {
      const promises = Array.from({ length: batchSize }).map(async () => {
        const start = performance.now();
        try {
          const res = await fetch(url);
          if (!res.ok && res.status >= 500) errors++;
          latencies.push(performance.now() - start);
        } catch (e) {
          errors++;
        }
      });
      await Promise.all(promises);
    };

    const overallStart = performance.now();
    for (let i = 0; i < totalRequests; i += concurrency) {
      await runBatch(Math.min(concurrency, totalRequests - i));
    }
    const overallElapsed = performance.now() - overallStart;

    latencies.sort((a, b) => a - b);
    const sum = latencies.reduce((acc, v) => acc + v, 0);
    const avg = sum / latencies.length;
    const p50 = latencies[Math.floor(latencies.length * 0.5)];
    const p95 = latencies[Math.floor(latencies.length * 0.95)];
    const p99 = latencies[Math.floor(latencies.length * 0.99)];
    const rps = (totalRequests / (overallElapsed / 1000)).toFixed(1);

    console.log(`\nEndpoint: ${name} (${totalRequests} requests, concurrency=${concurrency})`);
    console.log(`  - Avg Latency: ${avg.toFixed(2)} ms`);
    console.log(`  - p50 Latency: ${p50.toFixed(2)} ms`);
    console.log(`  - p95 Latency: ${p95.toFixed(2)} ms`);
    console.log(`  - p99 Latency: ${p99.toFixed(2)} ms`);
    console.log(`  - Throughput:  ${rps} req/sec`);
    console.log(`  - Error Rate:  ${((errors / totalRequests) * 100).toFixed(1)}%`);

    return { name, avg, p50, p95, p99, rps, errors };
  };

  // Run benchmarks on representative endpoints
  await benchmarkEndpoint("GET /health (Health Check)", `${baseUrl}/health`, 200, 10);
  await benchmarkEndpoint("GET /api/problems (Problem Listing)", `${baseUrl}/api/problems`, 200, 10);
  await benchmarkEndpoint("GET /api/problems/two-sum (Problem Details)", `${baseUrl}/api/problems/two-sum`, 200, 10);

  // 3. Measure Code Execution Latency
  console.log("\n-------------------------------------------------");
  console.log("Measuring External Code Execution Latency (Node.js script):");
  try {
    const execStart = performance.now();
    const result = await runUserCode("javascript", "console.log(1 + 1);");
    const execDuration = performance.now() - execStart;
    console.log(`  - External Code Execution Latency: ${execDuration.toFixed(2)} ms`);
    console.log(`  - Result: ${result.output.trim()} (Success: ${result.success})`);
  } catch (err) {
    console.log(`  - Execution note: ${err.message}`);
  }

  // 4. Measure Event Loop Delay & Memory Utilization
  eld.disable();
  const finalMem = process.memoryUsage();

  console.log("\n-------------------------------------------------");
  console.log("System Resource Profiling:");
  console.log(`  - Event Loop Delay (Mean): ${(eld.mean / 1e6).toFixed(3)} ms`);
  console.log(`  - Event Loop Delay (p99):  ${(eld.percentile(99) / 1e6).toFixed(3)} ms`);
  console.log(`  - Heap Used (Before):      ${(initialMem.heapUsed / 1024 / 1024).toFixed(2)} MB`);
  console.log(`  - Heap Used (After):       ${(finalMem.heapUsed / 1024 / 1024).toFixed(2)} MB`);
  console.log(`  - RSS (Resident Set):      ${(finalMem.rss / 1024 / 1024).toFixed(2)} MB`);
  console.log("=================================================\n");

  server.close();
};

runBenchmark();
