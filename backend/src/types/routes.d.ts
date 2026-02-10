// Type declaration for route modules
declare module '*.routes' {
  import { Router } from 'express';
  const router: Router;
  export default router;
}

declare module '*.routes.ts' {
  import { Router } from 'express';
  const router: Router;
  export default router;
}
