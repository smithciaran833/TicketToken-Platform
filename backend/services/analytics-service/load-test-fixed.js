const http = require('http');
const { performance } = require('perf_hooks');

async function loadTest() {
  console.log('🚀 Starting Analytics Service Load Test (Fixed)...');
  
  const concurrent = 50;
  const totalRequests = 500;
  const baseUrl = 'http://localhost:3009';
  
  // Test endpoints that don't require auth first
  const publicEndpoints = [
    '/health'
  ];
  
  let completed = 0;
  let errors = 0;
  const startTime = performance.now();
  
  console.log('Testing public endpoints...');
  
  for (let i = 0; i < totalRequests; i++) {
    const endpoint = publicEndpoints[i % publicEndpoints.length];
    
    setTimeout(() => {
      const req = http.get(baseUrl + endpoint, (res) => {
        completed++;
        if (res.statusCode !== 200) {
          errors++;
          console.log(`Error ${res.statusCode} for ${endpoint}`);
        }
        
        if (completed === totalRequests) {
          const duration = performance.now() - startTime;
          console.log(`✅ Load test complete:`);
          console.log(`   Requests: ${totalRequests}`);
          console.log(`   Duration: ${Math.round(duration)}ms`);
          console.log(`   RPS: ${Math.round(totalRequests / (duration / 1000))}`);
          console.log(`   Errors: ${errors}`);
          console.log(`   Success Rate: ${Math.round((completed - errors) / completed * 100)}%`);
          
          if (errors === 0) {
            console.log('🎉 All tests passed! Service is healthy.');
          }
        }
      });
      
      req.on('error', (err) => {
        completed++;
        errors++;
        console.log(`Request error: ${err.message}`);
      });
    }, i * 10);
  }
}

loadTest().catch(console.error);
