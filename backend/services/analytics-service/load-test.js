const http = require('http');
const { performance } = require('perf_hooks');

async function loadTest() {
  console.log('🚀 Starting Analytics Service Load Test...');
  
  const concurrent = 100;
  const totalRequests = 1000;
  const baseUrl = 'http://localhost:3009';
  
  const endpoints = [
    '/health',
    '/api/analytics/test-event/live-metrics',
    '/api/analytics/test-event/sales-velocity'
  ];
  
  let completed = 0;
  let errors = 0;
  const startTime = performance.now();
  
  for (let i = 0; i < totalRequests; i++) {
    const endpoint = endpoints[i % endpoints.length];
    
    setTimeout(() => {
      const req = http.get(baseUrl + endpoint, (res) => {
        completed++;
        if (res.statusCode !== 200) errors++;
        
        if (completed === totalRequests) {
          const duration = performance.now() - startTime;
          console.log(`✅ Load test complete:`);
          console.log(`   Requests: ${totalRequests}`);
          console.log(`   Duration: ${Math.round(duration)}ms`);
          console.log(`   RPS: ${Math.round(totalRequests / (duration / 1000))}`);
          console.log(`   Errors: ${errors}`);
          console.log(`   Success Rate: ${Math.round((completed - errors) / completed * 100)}%`);
        }
      });
      
      req.on('error', () => {
        completed++;
        errors++;
      });
    }, i * 10); // Spread requests over time
  }
}

loadTest().catch(console.error);
