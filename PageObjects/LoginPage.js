const { url } = require("inspector");

// PageObjects/LoginPage.js
class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('#UserName');   // use the correct selector
    this.passwordInput = page.locator('#Password'); // use the correct selector
    this.loginButton = page.getByRole('button', { name: 'Login' }); // or getByRole if button has text "Login"
  }

  async goto() {
    await this.page.goto('https://al-arise-qa-publicaccess.citigovcloud.com/Account/Login');
  }

  async ValidLogin(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
