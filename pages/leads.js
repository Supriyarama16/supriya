import { expect } from "@playwright/test"
import { dropdown } from "../utils/contactsdropdown"

export class leadsclass{
    constructor (page){
        this.page=page
        this.clicklead=page.getByRole('link',{name:'Leads'})
        this.createlead= page.getByRole('img',{name:'Create Lead...'})
        
        this.salutation=page.locator('//select[@name="salutationtype"]')
        this.fname=page.locator('//input[@name="firstname"]')
        this.lname=page.locator('//input[@name="lastname"]')
        this.compname= page.locator('//input[@name="company"]')
        this.save=page.getByRole('button',{name:'Save '}).first()
        this.lastnametext=page.locator('//span[@id="dtlview_Last Name"]')
        this.compnametext=page.locator('//span[@id="dtlview_Company"]')
        
    }

async createlead1(firstname,lastname,companyname){
    await this.clicklead.click()
    await this.createlead.click()
   // await this.salutation.selectOption('Mr.')
   await dropdown(this.salutation, {value:'Mr.'})
    await this.fname.fill(firstname)
    await this.lname.fill(lastname)
    await this.compname.fill(companyname)
     await this.save.click()
    await expect(this.lastnametext).toContainText(lastname)
    await expect(this.compnametext).toContainText(companyname)
   

}
}
