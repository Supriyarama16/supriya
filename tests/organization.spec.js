import {expect,test} from "@playwright/test"
import login from '../testdata/login.json'
import organizationdata from '../testdata/organizationdata.json'
import { loginclass } from "../pages/login"
import { organisationclass } from "../pages/organization"
import { sign } from "node:crypto"
import { url } from "node:inspector"
import { random } from "../utils/Randomnames"

/*test("Select Organization from popup", async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("http://localhost:8888/index.php?action=index&module=Home");

    // Login
    await page.locator("//input[@name='user_name']").fill("admin");
    await page.locator("//input[@name='user_password']").fill("admin");
    await page.getByRole("button", { name: "Login" }).click();

    // Open Create Organization page
    await page.getByRole("link", { name: "Organizations" }).click();
    await page.getByRole("img", { name: "Create Organization..." }).click();

    await page.locator("//input[@name='accountname']").fill("TCS");

    // Click the + icon and capture the popup window
    const [popup] = await Promise.all([
        context.waitForEvent("page"),
        page.locator("//img[@title='Select']").click()
    ]);

    // Wait until popup is loaded
    await popup.waitForLoadState();

    // Click Sony India Pvt lmt
    await popup.getByRole("link", { name: "Sony India Pvt lmt" }).click();
await page.locator('//select[@name="industry"]').selectOption('Technology')
   await page.locator('//select[@name="accounttype"]').selectOption('Investor') 
    
await page.locator('//input[@name="phone"]').fill('9123456782')
await page.waitForTimeout(2000)
await page.getByRole('button', {name: 'Save '}).first().click()
await page.waitForTimeout(5000)
})*/

/*test("Select Organization from popup", async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto(login.url);

    // Login
    await page.locator("//input[@name='user_name']").fill(login.username);
    await page.locator("//input[@name='user_password']").fill(login.password);
    await page.getByRole("button", { name: "Login" }).click();

    // Open Create Organization page
    await page.getByRole("link", { name: "Organizations" }).click();
    await page.getByRole("img", { name: "Create Organization..." }).click();

    await page.locator("//input[@name='accountname']").fill(organization.accname);

    // Click the + icon and capture the popup window
    const [popup] = await Promise.all([
        context.waitForEvent("page"),
        page.locator("//img[@title='Select']").click()
    ]);

    // Wait until popup is loaded
    await popup.waitForLoadState();

    // Click Sony India Pvt lmt
    await popup.getByRole("link", { name: "Sony India Pvt lmt" }).click();
await page.locator('//select[@name="industry"]').selectOption('Technology')
   await page.locator('//select[@name="accounttype"]').selectOption('Investor') 
    
await page.locator('//input[@name="phone"]').fill(organization.phone)
await page.waitForTimeout(2000)

await page.locator('//input[@name="email1"]').fill(organization.email)
await page.locator('//input[@name="website"]').fill(organization.website)
await page.getByRole('button', {name: 'Save '}).first().click()
await page.waitForTimeout(5000)
})*/

test.only("organisation", async ({page})=>{
    test.slow()
    let sign=new loginclass(page)
    await sign.launchurl(login.url)
    await sign.details(login.username,login.password)

    let org=new organisationclass(page)
   // await org.organisation(organization.accname,organization.phone,organization.email,organization.website)
let random_fun=random()
let accname1=organizationdata.accname+random_fun
let phone1=organizationdata.phone
let email1=organizationdata.email
let website1=organizationdata.website

await org.createorganisation1(accname1, phone1,email1,website1)
})