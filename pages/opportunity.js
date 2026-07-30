import { expect } from "@playwright/test"
import { window } from "../utils/contactswindow"

export class opportunityclass{
    constructor (page){
        this.page=page
        this.clickopp=page.getByRole('link', {name:'OPPORTUNITIES'})
        this.createopp=page.getByRole('img',{name:'Create Opportunity...'})
        this.oppname=page.locator('//input[@name="potentialname"]')
        this.plusicon=page.locator('(//img[@title="Select"])[1]')
        this.calendar=page.locator('//img[@id="jscal_trigger_closingdate"]')
        this.nextbutton=page.getByRole('cell',{name:'›'})
        this.clsdate=page.locator("//td[text()='August, 2026']/ancestor::table//td[text()='20']")
        this.save=page.getByRole('button',{name:'Save '})

    }

    async createopportunity1(oppname){
        await this.clickopp.click()
        await this.createopp.click()
        await this.oppname.fill(oppname)

    //      const [popup1] = await Promise.all([
    //    this.page.waitForEvent("popup"),
    //     this.plusicon.click()
    // ]);

    let popup= await window(this.page, this.plusicon.click())
    //await popup1.waitForLoadState()
        await popup.getByRole('link',{name:'Ford'}).click()
        await this.page.bringToFront()

        await this.calendar.click()
        await this.nextbutton.click()
        await this.clsdate.click()
        await this.save.first().click()

    }
}