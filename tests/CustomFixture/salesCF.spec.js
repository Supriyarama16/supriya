import {test} from '../../fixtures/crmfixtures'
import { random } from '../../utils/Randomnames'
import salesdata from '../../testdata/salesdata.json'

test('salesfix', async ({Sal}) => {
    test.slow()
    let random_fun=random()
    let sub1= salesdata.subject+random_fun;
    let bill_street01=salesdata.bill_street+random_fun;
    let ship_street01=salesdata.ship_street+random_fun;
    let quantity01=salesdata.quantity

    await Sal.createsales1(sub1,bill_street01,ship_street01,quantity01)
    
})