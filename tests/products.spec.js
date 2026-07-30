import {test} from "@playwright/test"
import login from '../testdata/login.json'
import productdata from '../testdata/productdata.json'
import { loginclass } from "../pages/login"
import { productclass } from "../pages/product"
import { random } from "../utils/Randomnames"


/*test('Products link', async({page})=>{
    await page.goto('http://localhost:8888/index.php?action=index&module=Home')
    //logging in to the application
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button', {name:'Login'}).click()

    //validation

    //Login to vtiger application
    // ->click on products link
    // ->click on create product lookup image
    // ->Enter product name
    // ->click on save Btn
    // ->verify whether the product is created in product Information page
    // -> Logout from the application.

    await page.getByRole('link', {name:'Products'}).click()
    await page.getByRole('img',{name:'Create Product...'}).click()
    await page.locator('//input[@name="productname"]').fill('electronics')
    let pname=await page.locator('//input[@name="productname"]').inputValue()
    await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()

    //validation

    let valid=await page.locator('//span[@id="dtlview_Product Name"]').textContent()
    if(pname===valid){
        console.log('Product is created');
        
    }else{
        console.log('Product is not created');
        
    }
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()

})*/


/*test('Products link', async({page})=>{
test.slow()
   await page.goto(login.url)
    await page.locator('//input[@name="user_name"]').fill(login.username)
    await page.locator('//input[@name="user_password"]').fill(login.password)
    await page.getByRole('button', {name:'Login'}).click()

    await page.getByRole('link', {name:'Products'}).click()
    await page.getByRole('img',{name:'Create Product...'}).click()
    await page.locator('//input[@name="productname"]').fill(product.pname)
    let pname=await page.locator('//input[@name="productname"]').inputValue()
    await page.locator('//input[@name="website"]').fill(product.website)
    await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()

    //validation

    let valid=await page.locator('//span[@id="dtlview_Product Name"]').textContent()
    if(pname===valid){
        console.log('Product is created');
        
    }else{
        console.log('Product is not created');
        
    }
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()

})*/


test.only('product', async({page})=>{
    test.slow()
    let sign= new loginclass(page)
    await sign.launchurl(login.url)
    await sign.details(login.username, login.password)
    let prod=new productclass(page)
    //await prod.product1(product.pname)
    let random_fun=random()
    let prodname=productdata.pname+random_fun
    await prod.createproduct1(prodname)

})