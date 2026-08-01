import { expect } from "@playwright/test"
import { window } from "../utils/contactswindow"

export class Invoiceclass{
    constructor (page){
        this.page=page
        this.more=page.getByRole('link',{name:'More'})
        this.invoice=page.locator('//a[@name="Invoice"]')
        this.clickcreateicon=page.locator('//img[@title="Create Invoice..."]')
        this.sub=page.locator('//input[@name="subject"]')
        this.plusicon1=page.locator('(//img[@title="Select"])[1]')
        this.plusicon2=page.locator('(//img[@title="Select"])[2]')
        this.plusicon3=page.locator('(//img[@title="Select"])[3]')
        this.billadd1=page.locator('//textarea[@name="bill_street"]')
        this.stradd1=page.locator('//textarea[@name="ship_street"]')
        this.item= page.locator('//img[@id="searchIcon1"]')
        this.qty=page.locator('//input[@name="qty1"]')
        this.save=page.locator('(//input[@title="Save [Alt+S]"])[1]')
        this.subtxt=page.locator('//td[@id="mouseArea_Subject"]')
    }

    async createInvoice1(subject_1,bill_street_1,ship_street_1,quantity_1){
        await this.more.waitFor({ state: 'visible' ,  timeout: 90000});
        await this.more.hover()
        await this.invoice.waitFor({ state: 'visible',  timeout: 90000 });
        await this.invoice.click()
        await this.clickcreateicon.click()
        await this.sub.fill(subject_1)
        
    //      
    let popup=await window(this.page, this.plusicon1.click())
  //  await popup1.waitForLoadState()
        await popup.getByRole('link',{name:'salesorder'}).click()
        await this.page.bringToFront()

    //     const [popup2] = await Promise.all([
    //    this.page.waitForEvent("popup"),
    //     this.plusicon2.click()
    // ]);
  //  await popup2.waitForLoadState()
  let popup2= await window(this.page, this.plusicon2.click())
        await popup2.getByRole('//a[@id="2"]').click()
        await this.page.bringToFront()

    //    const [popup3] = await Promise.all([
    //    this.page.waitForEvent("popup"),
    //     this.plusicon3.click()
    // ]);
    // await popup3.waitForLoadState()

    let popup3= await window(this.page, this.plusicon3.click())
    await this.page.bringToFront()
        await popup3.getByRole('link',{name:'Ford'}).click()

await this.billadd1.fill(bill_street_1)
await this.stradd1.fill(ship_street_1)

// const [popup4] = await Promise.all([
//        this.page.waitForEvent("popup"),
//         this.item.click()
//     ]);        
//     await popup4.waitForLoadState()

let popup4= await window(this.page, this.item.click())
    await popup4.getByRole('link',{name:'app'}).click()
    await this.page.bringToFront()
        
 await this.qty.fill(quantity_1)
        await this.save.click()
        await this.page.waitForTimeout(5000)
await expect (this.subtxt).toContainText(subject_1) 

    }
}