import { Page } from '@playwright/test';
import { LoginFormComponent } from '../components/LoginFormComponent';

export class AuthTasks {
  private readonly loginForm: LoginFormComponent;

  constructor(private readonly page: Page) {
    this.loginForm = new LoginFormComponent(page);
  }

  async goToLoginPage(): Promise<void> {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async loginWithCredentials(username: string, password: string): Promise<void> {
    await this.loginForm.fillUsername(username);
    await this.loginForm.fillPassword(password);
    await this.loginForm.submit();
  }
}
