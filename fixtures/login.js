import {test as base} from '@playwright/test'
import { loginclass } from '../pages/login' // loginclass is a classname used in pages/login.js

export let test=base.extend({ // base.extend accepts object
    login: async({page},use)=>{ // for login use complete page fixture
        // Keyname login is fixture
        let signin= new loginclass(page)
        await signin.launchurl() //launchurl is a method from login.js pages
        await signin.details()
        await use(page)

    }
})