import { expect } from "@playwright/test";

export class PurchasePage {
    constructor(page) {
        this.page = page;

        this.name = page.locator('#inputName');
        this.address = page.locator('#address');
        this.city = page.locator('#city');
        this.state = page.locator('#state');
        this.zip = page.locator('#zipCode');

        this.cardType = page.locator('#cardType');
        this.cardNumber = page.locator('#creditCardNumber');
        this.cardMonth = page.locator('#creditCardMonth');
        this.nameOnCard = page.locator('#nameOnCard');

        this.rememberMe = page.locator('#rememberMe');
        this.purchaseBtn = page.locator('input[value="Purchase Flight"]');
    }

    async verifyPage() {
        await expect(this.page).toHaveURL(/purchase.php/);
    }

    async fillForm(details) {
        await this.name.fill(details.name);
        await this.address.fill(details.address);
        await this.city.fill(details.city);
        await this.state.fill(details.state);
        await this.zip.fill(details.zip);

        await this.cardType.selectOption(details.cardType);
        await this.cardNumber.fill(details.cardNumber);
        await this.cardMonth.fill(details.cardMonth);
        await this.nameOnCard.fill(details.nameOnCard);

        await this.rememberMe.check();
    }

    async purchaseFlight() {
        await this.purchaseBtn.click();
    }

    async verifySuccess() {
        await this.page.waitForSelector('text=Thank you for your purchase today!');
    }
}