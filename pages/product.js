import { dropdown } from "../utils/contactsdropdown"


export class productclass{
    constructor (page){
        this.page=page
        this.product=page.getByRole('link', {name:'Products'})
        this.createproduct=page.getByRole('img',{name:'Create Product...'})
        this.prodname=page.locator('//input[@name="productname"]')
        this.pcategory=page.locator('//select[@name="productcategory"]')
        this.save=page.locator('(//input[@title="Save [Alt+S]"])[1]')
    }

async createproduct1(pname){
    await this.product.click()
    await this.createproduct.click()
    await this.prodname.fill(pname)
   // await this.pcategory.selectOption('Software')
   await dropdown(this.pcategory,{value:'Software'})
    await this.save.click()
}
        
    }
