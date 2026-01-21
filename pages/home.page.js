export class HomePage {
    constructor(page) {
      this.page = page;
    }

    async isAtHome() {
    await this.page.waitForURL(/home.html/);
    }
}