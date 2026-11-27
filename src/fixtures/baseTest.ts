import { test as base } from '@playwright/test';
import { AuthTasks } from '../tasks/AuthTasks';
import { AuthAssertions } from '../assertions/AuthAssertions';

type Fixtures = {
  authTasks: AuthTasks;
  authAssertions: AuthAssertions;
};

export const test = base.extend<Fixtures>({
  authTasks: async ({ page }, use) => {
    await use(new AuthTasks(page));
  },
  authAssertions: async ({ page }, use) => {
    await use(new AuthAssertions(page));
  },
});

export { expect } from '@playwright/test';
