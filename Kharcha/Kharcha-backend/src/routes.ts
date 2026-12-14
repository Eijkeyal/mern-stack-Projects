import { Express } from 'express';
import authRouter from './users/users.routes'; // ← if auth lives here (see note below)
import usersRouter from './users/users.routes';
import categoriesRouter from './categories/categories.routes';
import receiptsRouter from './receipts/receipts.routes';
import budgetsRouter from './budgets/budgets.routes';
import alertsRouter from './alerts/alerts.routes';
import dashboardRouter from './dashboard/dashboard.routes';

export function mountRoutes(app: Express): void {
  app.use('/api/v1/users', usersRouter);
  app.use('/api/v1/categories', categoriesRouter);
  app.use('/api/v1/receipts', receiptsRouter);
  app.use('/api/v1/budgets', budgetsRouter);
  app.use('/api/v1/alerts', alertsRouter);
  app.use('/api/v1/dashboard', dashboardRouter);
}