import { appRouter } from '../server/routers';

console.log('Testing demo router accessibility...');
console.log('Router type:', typeof appRouter);

// Access the router structure correctly
const router = (appRouter as any)._def?.router;
console.log('Router keys:', Object.keys(router || {}));
console.log('Has demo router:', 'demo' in (router || {}));

// Check procedures
const procedures = (appRouter as any)._def?.procedures;
console.log('Procedures keys:', Object.keys(procedures || {}));

// Check if demo.submitRequest exists
if (procedures) {
  console.log('demo.submitRequest exists:', 'demo.submitRequest' in procedures);
}
