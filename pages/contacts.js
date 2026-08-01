import { dropdown } from "../utils/contactsdropdown"
import { window } from "../utils/contactswindow"

export class contactsclass{
    constructor (page){
        this.page=page
        this.clickcontacts=page.getByRole('link',{name:'Contacts'})
        this.createcontact=page.getByRole('img',{name:'Create Contact...'})
        this.salutation=page.locator('//select[@name="salutationtype"]')
        this.firstname=page.locator('//input[@name="firstname"]')
        this.lastname=page.locator('//input[@name="lastname"]')
        this.plusicon=page.locator("(//img[@title='Select'])[1]")
       // this.title=page.locator('//input[@id="title"]')
        this.calendar=page.locator("//img[@id='jscal_trigger_birthday']")
        this.backbutton=("(//td[text()='August, 2026']/ancestor::table//td[@class='button nav'])[2]")
        this.dob= page.locator("//td[text()='July, 2026']/ancestor::table//td[text()='15']")
       // this.dept= page.locator('//input[@id="department"]')
        this.save= page.locator('(//input[@title="Save [Alt+S]"])[1]')
    }

    async createcontacts1(fname,lname){
       await this.clickcontacts.click()
       await this.createcontact.click()
       // await this.salutation.selectOption('Mr.')
       await dropdown(this.salutation,{value:'Mr.'})
        await this.firstname.fill(fname)
            await this.lastname.fill(lname)

    //     let [popup] = await Promise.all([
    //    this.page.waitForEvent("popup"),

    //     this.plusicon.click()
    // ]);

    let popup=await window(this.page, this.plusicon.click())
    await popup.getByRole("link", { name: "Sony India Pvt lmt" }).click();
    await this.page.bringToFront() //popup closes automatically and brings control to the parent page

    //await this.title.fill(title)
    await this.calendar.click()
    await this.backbutton.click()
    await this.dob.click()
    //await this.dept.fill(department)
    await this.save.click()

    }
}