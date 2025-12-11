import { appRouter } from '../server/routers';

console.log('=== Testing AppRouter Structure ===');
console.log(JSON.stringify(appRouter, null, 2).substring(0, 500));

// Try calling a procedure
console.log('\n=== Attempting to create caller ===');
try {
  const caller = appRouter.createCaller({
    user: null,
    req: {} as any,
    res: {} as any,
  });
  
  console.log('Caller created successfully');
  console.log('Caller keys:', Object.keys(caller));
  console.log('Has demo:', 'demo' in caller);
  
  if ('demo' in caller) {
    console.log('Demo keys:', Object.keys((caller as any).demo));
  }
} catch (error) {
  console.error('Error creating caller:', error);
}
