import {test} from "@playwright/test"
import login from "../testdata/login.json"
import Invoicedata from "../testdata/Invoicedata.json"
import { loginclass } from "../pages/login"
import { Invoiceclass } from "../pages/Invoice"
import { sign} from "node:crypto"
import { url } from "node:inspector"
import { random } from "../utils/Randomnames"

/*test("Invoice", async({page})=>{
    test.slow()
   await page.goto('http://localhost:8888/index.php?action=index&module=Home')
    //logging in to the application
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button', {name:'Login'}).click()

    await page.locator('//a[text()="More"]').hover()
    await page.locator('//a[@name="Invoice"]').click()
    await page.getByRole('img',{name:'Create Invoice...'}).click()
    await page.locator('//input[@name="subject"]').fill('AddInvoice')

    const [popup1]=await Promise.all([
    page.context().waitForEvent("popup"),
  await page.locator('(//img[@title="Select"])[1]').click()
  
]);
await popup1.waitForLoadState();
await popup1.getByRole('link',{name:'salesorder'}).click()

const [popup2]=await Promise.all([
    page.context().waitForEvent("popup"),
  await page.locator('(//img[@title="Select"])[2]').click()
  
]);
await popup2.waitForLoadState();
await popup2.getByRole('link',{name:'Supriya Vinay'}).click()

const [popup3]=await Promise.all([
    page.context().waitForEvent("popup"),
  await page.locator('(//img[@title="Select"])[3]').click()
  
]);
await popup3.waitForLoadState();
await popup3.getByRole('link',{name:'Ford'}).click()

await page.locator('//textarea[@name="bill_street"]').fill("1495, Banglore")
await page.locator('//textarea[@name="ship_street"]').fill("1122, Banglore")
let search= await page.locator('//img[@id="searchIcon1"]')
await search.scrollIntoViewIfNeeded()
const[popup4]=await Promise.all([
    page.context().waitForEvent("popup"),
  search.click()
  
]);
await popup4.waitForLoadState();
await popup4.getByRole('link',{name:'electronics'}).click()
await page.locator('//input[@name="qty1"]').fill('10')
await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()
await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()


})*/



/*test("Invoice", async({page})=>{
    test.slow()
   await page.goto(login.url)
    await page.locator('//input[@name="user_name"]').fill(login.username)
    await page.locator('//input[@name="user_password"]').fill(login.password)
    await page.getByRole('button', {name:'Login'}).click()


    await page.locator('//a[text()="More"]').hover()
    await page.locator('//a[@name="Invoice"]').click()
    await page.getByRole('img',{name:'Create Invoice...'}).click()
    await page.locator('//input[@name="subject"]').fill(invoice.subject)

    const [popup1]=await Promise.all([
    page.context().waitForEvent("page"),
  await page.locator('(//img[@title="Select"])[1]').click()
  
]);
await popup1.waitForLoadState();
await popup1.getByRole('link',{name:'salesorder'}).click()

const [popup2]=await Promise.all([
    page.context().waitForEvent("page"),
  await page.locator('(//img[@title="Select"])[2]').click()
  
]);
await popup2.waitForLoadState();
await popup2.getByRole('link',{name:'Supriya Vinay'}).click()

const [popup3]=await Promise.all([
    page.context().waitForEvent("page"),
  await page.locator('(//img[@title="Select"])[3]').click()
  
]);
await popup3.waitForLoadState();
await popup3.getByRole('link',{name:'Ford'}).click()

await page.locator('//textarea[@name="bill_street"]').fill(invoice["bill-street"])
await page.locator('//textarea[@name="ship_street"]').fill(invoice["ship-street"])
let search= await page.locator('//img[@id="searchIcon1"]')
await search.scrollIntoViewIfNeeded()
const[popup4]=await Promise.all([
    page.context().waitForEvent("page"),
  search.click()
  
]);
await popup4.waitForLoadState();
await popup4.getByRole('link',{name:'electronics'}).click()
await page.locator('//input[@name="qty1"]').fill('10')
await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()
await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()


})*/

test.only('Invoice', async({page})=>{
  test.slow()
  let sign=new loginclass(page)
  await sign.launchurl(login.url)
  await sign.details(login.username,login.password)

   let inv=new Invoiceclass(page)
 // await inv.Invoice1(Invoice.subject,Invoice["bill-street"],Invoice["ship-street"],Invoice.quantity)

 let random_fun=random()
 let sub1=Invoicedata.subject+random_fun;
 let bill_street1=Invoicedata.bill_street+random_fun;
 let ship_street1=Invoicedata.ship_street+random_fun;
 let quantity1=Invoicedata.quantity
 let name=await inv.createInvoice1(sub1,bill_street1,ship_street1,quantity1)
})
