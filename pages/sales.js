import { window } from "../utils/contactswindow"

export class salesclass{
constructor (page){
        this.page=page
         this.more=page.getByRole('link',{name:'More'})
         this.sales=page.locator('//a[@name="Sales Order"]')
         this.createsales=page.locator('//img[@title="Create Sales Order..."]')
         this.subject=page.locator('//input[@name="subject"]')
         this.oppname=page.locator('(//img[@title="Select"])[1]')
         this.quotename=page.locator('(//img[@title="Select"])[2]')
         this.contact=page.locator('(//img[@title="Select"])[3]')
         this.orgname=page.locator('(//img[@title="Select"])[4]')
         this.billadd=page.locator('//textarea[@name="bill_street"]')
         this.strtadd=page.locator('//textarea[@name="ship_street"]')
         this.search=page.locator('//img[@id="searchIcon1"]')
         this.qty=page.locator('//input[@name="qty1"]')
         this.save=page.locator('(//input[@title="Save [Alt+S]"])[1]')
         this.profile=page.locator('//img[@src="themes/softed/images/user.PNG"]')
         this.logout=page.locator('//a[@href="index.php?module=Users&action=Logout"]')
}
async createsales1(subject,bill_street,ship_street,quantity){
   await this.more.waitFor({ state: 'visible' ,  timeout: 90000});
   await this.more.hover()
   await this.sales.waitFor({ state: 'visible',  timeout: 90000 });
   await this.sales.click()
   await this.createsales.click()
   
   await this.subject.fill(subject)
// const [popup1] = await Promise.all([
//          this.page.waitForEvent("popup"),
//          await this.oppname.click()
// ]);

let popup1=await window(this.page, this.oppname.click())
await popup1.getByRole('link',{name:'TCS'}).click()
await this.page.bringToFront()

// const [popup2] = await Promise.all([
//          this.page.waitForEvent("popup"),
//          await this.quotename.click()
// ]);
let popup2=await window(this.page, this.quotename.click())
await popup2.getByRole('link',{name:'Software Product'}).click()
await this.page.bringToFront()

// const [popup3] = await Promise.all([
//          this.page.waitForEvent("popup"),
//          await this.contact.click()
// ]);
let popup3= await window(this.page, this.contact.click())
await popup3.getByRole('//a[@id="2"]').click()
await this.page.bringToFront()

// const [popup4] = await Promise.all([
//          this.page.waitForEvent("popup"),
//          await this.orgname.click()
// ]);

let popup4= await window(this.page, this.orgname.click())
await popup4.getByRole('link',{name:'NNI lmt'}).click()
await this.page.bringToFront()

await this.billadd.fill(bill_street)
await this.strtadd.fill(ship_street)

// const [popup5] = await Promise.all([
//          this.page.waitForEvent("popup"),
//          await this.search.click()
// ]);

let popup5= await window(this.page, this.search.click())
await popup5.getByRole('link',{name:'electronics'}).click()
await this.page.bringToFront()

await this.qty.fill(quantity)
await this.save.click()
await this.profile.hover()
await this.logout.click()
}
}