import { test } from "playwright/test";   
import { MainPage } from "../pages/MainPage";

test.describe("Main Page Tests", () => {
    let mainPage: MainPage;
    
    test.beforeEach(async ({ page }) => {
        mainPage = new MainPage(page);
        await mainPage.open();
        test.setTimeout(120000);
    });

     test('click start Quest Button', async () => {
        await mainPage.fillName("Sasha");
        await mainPage.fillEmail("srodimina@gmail.com");

        await mainPage.clickJoinGuildButton();
        await mainPage.verifyAlertVisible();
        await mainPage.clickOkButton();
        await mainPage.verifyAlertNotVisible();
    });

});
 
