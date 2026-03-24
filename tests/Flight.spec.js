import { test } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { ReservePage } from "../pages/ReservePage";
import { PurchasePage } from "../pages/PurchasePage";
import { flightData } from "../utils/testData";

test('Flight Ticket Booking using POM + Utils', async ({ page }) => {

    const homePage = new HomePage(page);
    const reservePage = new ReservePage(page);
    const purchasePage = new PurchasePage(page);

    // Home Page
    await homePage.goto();
    await homePage.selectCities(flightData.fromCity, flightData.toCity);
    await homePage.clickFindFlights();

    // Reserve Page
    await reservePage.verifyPage();
    await reservePage.chooseLastFlight();

    // Purchase Page
    await purchasePage.verifyPage();

    await purchasePage.fillForm({
        ...flightData.passenger,
        ...flightData.payment
    });

    await purchasePage.purchaseFlight();
    await purchasePage.verifySuccess();
});