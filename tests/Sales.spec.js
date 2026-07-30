import {test} from "@playwright/test"
import login from "../testdata/login.json"
import salesdata from "../testdata/salesdata.json"
import { loginclass } from "../pages/login"
import { salesclass } from "../pages/sales"
import { sign } from "node:crypto"
import { url } from "node:inspector"
import { random } from "../utils/Randomnames"

/*test("Salesorder", async({page})=>{
    test.slow()
   await page.goto('http://localhost:8888/index.php?action=index&module=Home')
    //logging in to the application
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button', {name:'Login'}).click()

    await page.locator('//a[text()="More"]').hover()
    await page.locator('//a[@name="Sales Order"]').click()
    await page.getByRole('img',{name:'Create Sales Order...'}).click()
    await page.locator('//input[@name="subject"]').fill('salesorder')

    const [popup3]=await Promise.all([
    page.context().waitForEvent("page"),
  await page.locator('(//img[@title="Select"])[1]').click()
  
]);
await popup3.waitForLoadState();
await popup3.getByRole('link',{name:'TCS'}).click()

    const[popup]=await Promise.all([
        page.context().waitForEvent('page'),
        await page.locator('(//img[@title="Select"])[2]').click()
    ]);
    await popup.waitForLoadState();
    await popup.getByRole('link',{name:'Software Product'}).click()

    const [popup1]=await Promise.all([
    page.context().waitForEvent("page"),
  await page.locator('(//img[@title="Select"])[3]').click()
  
]);
await popup1.waitForLoadState();
await popup1.getByRole('link',{name:'Supriya Vinay'}).click()

const [popup4]=await Promise.all([
    page.context().waitForEvent("page"),
  await page.locator('(//img[@title="Select"])[4]').click()
  
]);
await popup4.waitForLoadState();
await popup4.getByRole('link',{name:'NNI lmt'}).click()

await page.locator('//textarea[@name="bill_street"]').fill("1495, Banglore")
await page.locator('//textarea[@name="ship_street"]').fill("1122, Banglore")
let search= await page.locator('//img[@id="searchIcon1"]')
await search.scrollIntoViewIfNeeded()
const[popup5]=await Promise.all([
    page.context().waitForEvent("page"),
  search.click()
  
]);
await popup5.waitForLoadState();
await popup5.getByRole('link',{name:'electronics'}).click()
await page.locator('//input[@name="qty1"]').fill('10')
await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()
await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()

}) */



/*test("Salesorder", async({page})=>{
    test.slow()
  await page.goto(login.url)
    await page.locator('//input[@name="user_name"]').fill(login.username)
    await page.locator('//input[@name="user_password"]').fill(login.password)
    await page.getByRole('button', {name:'Login'}).click()


    await page.locator('//a[text()="More"]').hover()
    await page.locator('//a[@name="Sales Order"]').click()
    await page.getByRole('img',{name:'Create Sales Order...'}).click()
    await page.locator('//input[@name="subject"]').fill(sales.subject)

    const [popup3]=await Promise.all([
    page.context().waitForEvent("page"),
  await page.locator('(//img[@title="Select"])[1]').click()
  
]);
await popup3.waitForLoadState();
await popup3.getByRole('link',{name:'TCS'}).click()

    const[popup]=await Promise.all([
        page.context().waitForEvent('page'),
        await page.locator('(//img[@title="Select"])[2]').click()
    ]);
    await popup.waitForLoadState();
    await popup.getByRole('link',{name:'Software Product'}).click()

    const [popup1]=await Promise.all([
    page.context().waitForEvent("page"),
  await page.locator('(//img[@title="Select"])[3]').click()
  
]);
await popup1.waitForLoadState();
await popup1.getByRole('link',{name:'Supriya Vinay'}).click()

const [popup4]=await Promise.all([
    page.context().waitForEvent("page"),
  await page.locator('(//img[@title="Select"])[4]').click()
  
]);
await popup4.waitForLoadState();
await popup4.getByRole('link',{name:'NNI lmt'}).click()

await page.locator('//textarea[@name="bill_street"]').fill(sales["bill-street"])
await page.locator('//textarea[@name="ship_street"]').fill(sales["ship-street"])
let search= await page.locator('//img[@id="searchIcon1"]')
await search.scrollIntoViewIfNeeded()
const[popup5]=await Promise.all([
    page.context().waitForEvent("page"),
  search.click()
  
]);
await popup5.waitForLoadState();
await popup5.getByRole('link',{name:'electronics'}).click()
await page.locator('//input[@name="qty1"]').fill('10')
await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()
await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()

})*/

test.only('sales', async({page})=>{
  test.slow()
  let sign=new loginclass(page)
  await sign.launchurl(login.url)
  await sign.details(login.username, login.password)

  let sale=new salesclass(page)
 // await sale.sales1(sales.subject, sales["bill-street"],sales["ship-street"],sales.quantity)

let random_fun=random()
let subject1=salesdata.subject+random_fun;
let bill_street1= salesdata.bill_street+random_fun;
let ship_street1= salesdata.ship_street+random_fun;
let quantity1= salesdata.quantity

await sale.createsales1(subject1,bill_street1,ship_street1,quantity1)
})