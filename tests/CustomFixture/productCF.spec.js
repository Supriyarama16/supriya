import {test} from '../../fixtures/crmfixtures'
import { random} from '../../utils/Randomnames'
import productdata from '../../testdata/productdata.json'

test ('prodfix', async ({prod}) => {
    test.slow()
    let random_fun=random()
    let prodname1=productdata.pname+random_fun;

    await prod.createproduct1(prodname1)
    
})