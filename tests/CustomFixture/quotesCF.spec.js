import {test} from '../../fixtures/crmfixtures'
import { random } from '../../utils/Randomnames'
import Quotedata from '../../testdata/Quotedata.json'

test('quoteesfix', async ({quo}) => {
    test.slow()
    let random_fun=random()
    let sub1= Quotedata.subject+random_fun;
    let bill_street01=Quotedata.bill_street+random_fun;
    let ship_street01=Quotedata.ship_street+random_fun;
    let quantity01=Quotedata.quantity

    await quo.createquotes1(sub1,bill_street01,ship_street01,quantity01)
    
})