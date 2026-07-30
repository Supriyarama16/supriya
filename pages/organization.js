import { dropdown } from "../utils/contactsdropdown";
import { window } from "../utils/contactswindow";

export class organisationclass{
    constructor (page){
        this.page=page
        this.clickorg= page.getByRole("link", { name: "Organizations" })
        this.createorg= page.getByRole("img", { name: "Create Organization..." })
        this.orgname= page.locator("//input[@name='accountname']")
        this.plusicon=  page.locator("//img[@title='Select']")
        this.Industry= page.locator('//select[@name="industry"]')
   this.type= page.locator('//select[@name="accounttype"]')
  this.phone= page.locator('//input[@name="phone"]')

this.email= page.locator('//input[@name="email1"]')
this.website= page.locator('//input[@name="website"]')
this.save= page.getByRole('button', {name: 'Save '}).first()
this.websitetext=page.locator('//span[@id="dtlview_Website"]')
    }

    async createorganisation1(accname,phone,email,website){
        await this.clickorg.click()
        await this.createorg.click()
      await  this.orgname.fill(accname)
    //    const [popup1] = await Promise.all([
    //    this.page.waitForEvent("popup"),
    //     this.plusicon.click()
    // ]);

    let popup=await window(this.page, this.plusicon.click())
   // await popup1.waitForLoadState()
    await popup.getByRole("link", { name: "Sony India Pvt lmt" }).click();
    await this.page.bringToFront()

     // await this.Industry.selectOption('Technology')
     await dropdown(this.Industry,{value:'Technology'})
    //  await this.type.selectOption('Investor')
    await dropdown(this.type,{value:'Investor'})
      await this.phone.fill(phone)
      await this.email.fill(email)
      await this.website.fill(website)
      await this.save.click()
    

    }
    
}