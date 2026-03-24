export class HomePage {
    constructor(page) {
        this.page = page;

        this.fromPort = page.locator('select[name="fromPort"]');
        this.toPort = page.locator('select[name="toPort"]');
        this.findFlightsBtn = page.locator('input[value="Find Flights"]');
    }

    async goto() {
        await this.page.goto('https://blazedemo.com/');
    }

    async selectCities(from, to) {
        await this.fromPort.selectOption(from);
        await this.toPort.selectOption(to);
    }

    async clickFindFlights() {
        await this.findFlightsBtn.click();
    }
}