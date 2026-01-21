export class LoginPage {
    constructor(page) {
      this.page = page;
      this.emailInput = page.getByTestId('inputEmail');
      this.passwordInput = page.getByTestId('inputPassword');
      this.loginButton = page.getByRole('button', { name: 'Login' });
      this.errorMessage = page.locator('#message');
    }

    async goto() {
      await this.page.goto('https://logintesting-nine.vercel.app');
    }

    async login(email, password) {
      await this.emailInput.fill(email);
      await this.passwordInput.fill(password);
      await this.loginButton.click();
    }
}