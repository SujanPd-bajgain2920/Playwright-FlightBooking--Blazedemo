import { expect } from "@playwright/test";

export class ReservePage {
    constructor(page) {
        this.page = page;

        this.chooseFlightBtn = page.locator('input[value="Choose This Flight"]');
    }

    async verifyPage() {
        await expect(this.page).toHaveURL(/reserve.php/);
    }

    async chooseLastFlight() {
        await this.chooseFlightBtn.last().click();
    }
}