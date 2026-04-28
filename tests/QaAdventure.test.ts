import { test } from "playwright/test";   
import { MainPage } from "../pages/MainPage";
import { QaAdventureConfigPage } from "../pages/QaAdventureConfigPage";


test.describe("Main Page Tests", () => {
    let mainPage: MainPage;
    let qaAdventureConfigPage: QaAdventureConfigPage;

    test.beforeEach(async ({ page }) => {
        mainPage = new MainPage(page);
        qaAdventureConfigPage = new QaAdventureConfigPage(page);
        await mainPage.open();
    });

     test('Quest configuration test', async () => {
        await mainPage.clickStartQuestButton();
        // <button type="button" class="btn" onclick="window.location.href='quest-configuration.html'" 
        // data-testid="start-quest-button" fdprocessedid="201gmj">Start Your Testing Quest</button>
        await qaAdventureConfigPage.verifyConfigPageHeaderVisible();
        await qaAdventureConfigPage.verifyColorOfInitiateAdventureButton();
    });
});