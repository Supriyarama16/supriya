export async function window(page,action) {
    let [popup] = await Promise.all([
       page.waitForEvent("popup"),
       action
    ])
    return popup// returns the pop-up page
    
}