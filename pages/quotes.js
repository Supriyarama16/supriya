import { dropdown } from "../utils/contactsdropdown"
import { window} from "../utils/contactswindow"

export class quotesclass{
    constructor (page){
        this.page=page
        this.more=page.getByRole('link',{name:'More'})
        this.quotes=page.locator('//a[@name="Quotes"]')
        this.createquotes=page.getByRole('img',{name:'Create Quote...'})
        this.sub=page.locator('//input[@name="subject"]')
        this.calendar=page.locator('//img[@id="jscal_trigger_validtill"]')
        this.date=page.locator("(//td[text()='July, 2026']/ancestor::table//td[text()='31'])[1]")
        this.plusicon1= page.locator('(//img[@title="Select"])[1]')
        this.stage=page.locator('//select[@name="quotestage"]')
        this.plusicon2=page.locator('(//img[@title="Select"])[2]')
        this.plusicon3=page.locator('(//img[@title="Select"])[3]')
        this.badd=page.locator('//textarea[@name="bill_street"]')
        this.sadd=page.locator('//textarea[@name="ship_street"]')
        this.item= page.locator('//img[@id="searchIcon1"]')
        this.qty=page.locator('//input[@name="qty1"]')
        this.save=page.locator('(//input[@title="Save [Alt+S]"])[1]')
    }
async createquotes1(subject,bill_street,ship_street,quantity){
        await this.more.waitFor({ state: 'visible',  timeout: 90000 });
   await this.more.hover()
   await this.quotes.waitFor({ state: 'visible' ,  timeout: 90000});
   await this.quotes.click()
   await this.createquotes.click()
   await this.sub.fill(subject)
   await this.calendar.click()
   await this.date.click()
    // const [popup1] = await Promise.all([
    //      this.page.waitForEvent("popup"),
    // await this.plusicon1.first().click()
    // ]);

    let popup=await window(this.page, this.plusicon1.click())
        await popup.getByRole('link',{name:'TCS'}).click()
        await this.page.bringToFront()

        // await this.stage.selectOption('Accepted')
        await dropdown(this.stage,{value:'Accepted'})

// const [popup2] = await Promise.all([
//          this.page.waitForEvent("popup"),
//     await this.plusicon2.click()
//     ]);

let popup2= await window(this.page,this.plusicon2.click())
        await popup2.getByRole('//a[@id="2"]').click()
await this.page.bringToFront()
        
// const [popup3] = await Promise.all([
//          this.page.waitForEvent("popup"),
//     await this.plusicon3.click()
// ]);

let popup3= await window(this.page, this.plusicon3.click())
        await popup3.getByRole('link',{name:'Ford'}).click()
        await this.page.bringToFront()

 await this.badd.fill(bill_street)
 await this.sadd.fill(ship_street)
 
//  const [popup4] = await Promise.all([
//          this.page.waitForEvent("popup"),

//     await this.item.click()
//  ]);

let popup4= await window(this.page, this.item.click())
        await popup4.getByRole('link',{name:'electronics'}).click()
        await this.page.bringToFront()

        await this.qty.fill(quantity)
        await this.save.click()


}

}