import { test, expect } from "@playwright/test";   
import { MainPage } from "../pages/MainPage";
import { QaAdventureConfigPage } from "../pages/QaAdventureConfigPage";
import { QuestPage } from "../pages/QuestPage";

test.describe('Quest Page Tests',() => {
    const questName = "QA Adventure";
    const questDescription = "Complete QA testing quest";
    test.setTimeout(60000);

    let mainPage: MainPage;
    let qaAdventureConfigPage: QaAdventureConfigPage;
    let questPage: QuestPage;

    test.beforeEach(async ({ page }) => {
        mainPage = new MainPage(page);
        qaAdventureConfigPage = new QaAdventureConfigPage(page);
        questPage = new QuestPage(page);
        await mainPage.open();
        await mainPage.verifyLoaded();
        await mainPage.clickStartQuestButton();
        await qaAdventureConfigPage.fillQuestName(questName);
        await qaAdventureConfigPage.fillQuestDescription(questDescription);
        await qaAdventureConfigPage.clickInitiateAdventureButton();
        await qaAdventureConfigPage.clickEmbarkOnTestingButton();

    });

    test('verify quest details are displayed', async () => {
        await questPage.verifyQuestDetails(questName, questDescription);

    });

    test('Verify progress bar is visible)', async () => {
        await questPage.verifyProgressBarVisible();

    });

    // default progress bar 30%
    test('Fix Bug increases progress', async () => {
        await expect(questPage.PROGRESS_BAR).toContainText('30% Defect-Free');
        await questPage.clickFixBug();
        await expect(questPage.PROGRESS_BAR).toContainText('40% Defect-Free');
        await questPage.clickFixBug();
        await expect(questPage.PROGRESS_BAR).toContainText('50% Defect-Free');
    });

        test('Fix Bug at 100% Defect-Free message appears', async () => {
        await expect(questPage.PROGRESS_BAR).toContainText('30% Defect-Free');
        await questPage.clickFixBug(); //40%
        await questPage.clickFixBug(); //50%
        await questPage.clickFixBug(); //60%
        await questPage.clickFixBug(); //70%
        await questPage.clickFixBug(); //80%
        await questPage.clickFixBug(); //90%
        await questPage.clickFixBug(); //100%
        await expect(questPage.ALERT_MESSAGE).toContainText('Victory! All defects vanquished!');
    });

        test('Find Bug decrease progress', async () => {
        await expect(questPage.PROGRESS_BAR).toContainText('30% Defect-Free');
        await questPage.clickFindBug();
        await expect(questPage.PROGRESS_BAR).toContainText('20% Defect-Free');
        await questPage.clickFindBug();
        await expect(questPage.PROGRESS_BAR).toContainText('10% Defect-Free');
    });

        test('Find Bug at 0% failure message appears', async () => {
        await expect(questPage.PROGRESS_BAR).toContainText('30% Defect-Free');
        await questPage.clickFindBug();
        await expect(questPage.PROGRESS_BAR).toContainText('20% Defect-Free');
        await questPage.clickFindBug();
        await expect(questPage.PROGRESS_BAR).toContainText('10% Defect-Free');
        await questPage.clickFindBug();
        await expect(questPage.ALERT_MESSAGE).toContainText('Quest Failed! The bugs have taken over.');
    });

        test('Verify reward sections are displayed', async () => {
        await expect(questPage.GOLD_COINS).toBeVisible;
        await expect(questPage.ARTIFACTS).toBeVisible;
        await expect(questPage.DAYS_OFF).toBeVisible;
    });

        test('Verify initial counts for each reward type are 0', async () => {
        await expect(questPage.GOLD_COINS).toHaveText('0');
        await expect(questPage.ARTIFACTS).toHaveText('0');
        await expect(questPage.DAYS_OFF).toHaveText('0');
    });
    
        test('Verify Action Buttons are visible', async () => {
        await expect(questPage.FIX_BUG_BUTTON).toBeVisible;
        await expect(questPage.FIND_BUG_BUTTON).toBeVisible;
        await expect(questPage.CLAIM_BONUS_BUTTON).toBeVisible;
        await expect(questPage.OBTAIN_QA_ARTIFACT_BUTTON).toBeVisible;
        await expect(questPage.EARN_DAYS_OFF_BUTTON).toBeVisible;
     });   

        test('Verify Claim Bonus adds 10 Gold Points at a click', async () => {
        await questPage.clickClaimBonus();
        await expect(questPage.GOLD_COINS).toHaveText('10');
        await questPage.clickClaimBonus();
        await expect(questPage.GOLD_COINS).toHaveText('20');
    });

        test('Verify Obtain Artifact adds 1 Artifact at a click', async () => {
        await questPage.clickObtainQaArtifact();
        await expect(questPage.ARTIFACTS).toHaveText('1');
        await questPage.clickObtainQaArtifact();
        await expect(questPage.ARTIFACTS).toHaveText('2');
    });

        test('Verify Earns Days Off adds 5 Days Off at a click', async () => {
        await questPage.clickEarnDaysOff();
        await expect(questPage.DAYS_OFF).toHaveText('5');
        await questPage.clickEarnDaysOff();
        await expect(questPage.DAYS_OFF).toHaveText('10');
    });

        test('Custom Custom QA Action filed and Submit Action Button is visible', async () => {
        await expect(questPage.CUSTOM_QA_ACTION_INPUT).toBeVisible;
        await expect(questPage.SUBMIT_ACTION_BUTTON).toBeVisible;  
    });

        test('Verify Custom QA Action can be filled and submitted', async () => {
        await questPage.enterCustomQaAction('Run Test Cases');
        await expect(questPage.CUSTOM_QA_ACTION_INPUT).toHaveValue('Run Test Cases');
        await questPage.SUBMIT_ACTION_BUTTON.click();
        await expect(questPage.ALERT_MESSAGE).toContainText('You have performed the action: Run Test Cases');
    });

        test('Verify empty Custom QA Action returns error message if submitted', async () => {
        await questPage.SUBMIT_ACTION_BUTTON.click();
        await expect(questPage.ALERT_MESSAGE).toContainText('Please enter a valid action.');
    });

        test('Verify display of the default Warrior Characters', async () => {
        await questPage.verifyWarriorsList();
    }); 

});
