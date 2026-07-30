import {test} from '../../fixtures/crmfixtures'
import { random } from '../../utils/Randomnames'
import oppurtunitydata from '../../testdata/opportunitydata.json'

test('oppfix', async ({oppr})=>{
    test.slow()
    let random_fun=random()
    let opprname=oppurtunitydata.oppname+random_fun;

    await oppr.createopportunity1(opprname)

})