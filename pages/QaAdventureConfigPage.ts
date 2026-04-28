import { expect, Locator, Page } from "@playwright/test";

export class QaAdventureConfigPage {
    private page: Page;
    readonly HEADER_TEXT: Locator;
    readonly INITIATE_ADVENTURE_BUTTON: Locator;
    readonly QUEST_NAME_INPUT_BOX: Locator;
    readonly QUEST_DESCRIPTION_INPUT_BOX: Locator
    readonly EMBARK_ON_TESTING_BUTTON: Locator;
    readonly QUEST_PAGE_HEADER: Locator;    
    
    constructor(page: Page) {
        this.page = page;
        this.HEADER_TEXT = this.page.getByRole('heading', { name: 'QA Adventure Configuration' });
        this.INITIATE_ADVENTURE_BUTTON = this.page.getByRole('button', { name: 'Initiate QA Adventure' });  
        this.QUEST_NAME_INPUT_BOX = this.page.locator('#questName');
        this.QUEST_DESCRIPTION_INPUT_BOX = this.page.locator('#questDescription');  
        this.EMBARK_ON_TESTING_BUTTON = this.page.getByRole('button', { name: 'Embark on Testing' });    
        this.QUEST_PAGE_HEADER = this.page.getByRole('heading', { name: 'QA Warriors' });    
    }   

    async verifyConfigPageHeaderVisible() {
        await expect(this.HEADER_TEXT).toBeVisible();
    }

    async verifyColorOfInitiateAdventureButton() {
        await expect(this.INITIATE_ADVENTURE_BUTTON).toHaveCSS('background-color', 'rgb(139, 26, 26)');
    }   


    async fillQuestName(name: string) {
        await this.QUEST_NAME_INPUT_BOX.fill(name);
    }

    async fillQuestDescription(description: string) {
        await this.QUEST_DESCRIPTION_INPUT_BOX.fill(description);
    }

        async clickInitiateAdventureButton() {
        await this.INITIATE_ADVENTURE_BUTTON.click();
    }
   
    async clickEmbarkOnTestingButton() {
        await this.EMBARK_ON_TESTING_BUTTON.click();
    }

    async verifyNavigationToQuestPage() {
        await expect(this.QUEST_PAGE_HEADER).toBeVisible();
    }
}