import { expect, Locator, Page } from "@playwright/test";

export class QuestPage {
    private page: Page;
    readonly QUEST_TITLE: Locator;
    readonly QUEST_DESCRIPTION: Locator;
    readonly PROGRESS_BAR: Locator;
    readonly ALERT_MESSAGE: Locator;
    readonly WARRIOR_LIST: Locator;
    readonly GOLD_COINS: Locator;
    readonly ARTIFACTS: Locator;
    readonly DAYS_OFF: Locator;
    readonly FIX_BUG_BUTTON: Locator;
    readonly FIND_BUG_BUTTON: Locator;
    readonly CLAIM_BONUS_BUTTON: Locator;
    readonly OBTAIN_QA_ARTIFACT_BUTTON: Locator
    readonly EARN_DAYS_OFF_BUTTON: Locator
    readonly CUSTOM_QA_ACTION_INPUT: Locator
    readonly SUBMIT_ACTION_BUTTON: Locator

   
    constructor(page: Page) {
        this.page = page;
        this.QUEST_TITLE = this.page.locator ('#questName');
        this.QUEST_DESCRIPTION = this.page.locator('#questDescription');
        this.PROGRESS_BAR = this.page.locator('#progressBarFill');
        this.ALERT_MESSAGE = this.page.locator('#customAlertMessage');
        this.WARRIOR_LIST = this.page.locator('ul li');
        this.GOLD_COINS = this.page.locator('#goldCount');
        this.ARTIFACTS = this.page.locator('#artifactCount');
        this.DAYS_OFF = this.page.locator('#honorCount');  
        this.FIX_BUG_BUTTON = this.page.getByRole('button', { name: 'Fix Bug' });
        this.FIND_BUG_BUTTON = this.page.getByRole('button', { name: 'Find Bug' });
        this.CLAIM_BONUS_BUTTON = this.page.getByRole('button', { name: 'Claim Bonus' });
        this.OBTAIN_QA_ARTIFACT_BUTTON = this.page.getByRole('button', { name: 'Obtain QA Artifact' });
        this.EARN_DAYS_OFF_BUTTON = this.page.getByRole('button', { name: 'Earn Days Off' });
        this.CUSTOM_QA_ACTION_INPUT = this.page.locator('#customInput');
        this.SUBMIT_ACTION_BUTTON = this.page.getByRole('button', { name: 'Submit Action' });
    
    }

    async verifyQuestDetails(name:string, description: string){
        await expect(this.QUEST_TITLE).toBeVisible();
        await expect(this.QUEST_DESCRIPTION).toBeVisible;

        // await expect(this.QUEST_TITLE).toHaveText('Qa');
        // await expect(this.QUEST_DESCRIPTION).toHaveText('quest');
    }

    async verifyProgressBarVisible(){
        await expect(this.PROGRESS_BAR).toBeVisible;
    }

    async verifyWarriorsList(){
        await expect(this.WARRIOR_LIST).toHaveCount(3);
        await expect(this.WARRIOR_LIST).toHaveText([
            'Warrior 1: Bug Hunter',
            'Warrior 2: Code Guardian',
            'Warrior 3: Test Mage'
        ]);
    }

    async clickFixBug(){
        await this.FIX_BUG_BUTTON.click();
    }

        async clickFindBug(){
        await this.FIND_BUG_BUTTON.click();
    }

        async clickClaimBonus(){
        await this.CLAIM_BONUS_BUTTON.click();
    }

        async clickObtainQaArtifact(){
        await this.OBTAIN_QA_ARTIFACT_BUTTON.click();
    }
        async clickEarnDaysOff(){
        await this.EARN_DAYS_OFF_BUTTON.click();
    }

        async enterCustomQaAction(action: string) {
        await this.CUSTOM_QA_ACTION_INPUT.fill(action);
        await this.SUBMIT_ACTION_BUTTON.click();
    }

        // async verifyWarriorsDisplayed(){
        //     await expect(this.page.getByText)
        // }
}