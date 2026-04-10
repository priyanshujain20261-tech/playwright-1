import {test,expect} from "@playwright/test"

test.describe("Inventory feature", () => {

    test.beforeEach("Login with valid creds", async({page}) => {

        //Go to website
        await page.goto("https://www.saucedemo.com/");

        //fill username
        await page.locator('[data-test="username"]').fill("standard_user");

        //fill password
        await page.locator('[data-test="password"]').fill("secret_sauce");
        
        //Click to login
        await page.locator('[data-test="login-button"]').click()

        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

    })

    test("should confirm all prices are non-zero values", async({page}) => {
        
        //Get a list of products
        let productsElms = page.locator(".inventory_item");
        await expect(productsElms).toHaveCount(6);

        //Get product name and prices
        let totalProducts = await productsElms.count();

        let priceArr = []
        for (let i=0;i<totalProducts;i++){
            let eleNode = productsElms.nth(i);

            let productName = await eleNode.locator(".inventory_item_name").innerText()

            let price = await eleNode.locator(".inventory_item_price").innerText()

            //Print the results 
            console.log(`Product: ${productName} and price: ${price}`);

            priceArr.push(price)

        }

        console.log(`Original Price Array: ${priceArr}`);

        let priceArrNum = priceArr.map((item) => parseFloat(item.replace("$","")));

        console.log(`modified price array: ${priceArrNum}`);

        let priceArrWithInvalidVals = priceArrNum.filter((item) => item<=0)

        if (priceArrWithInvalidVals.length > 0){
            console.log(`Error : zero price values found ${priceArrWithInvalidVals}`);
        }
        else{
            console.log(`INFO : All prices are non-zero values`)
        }

        expect(priceArrWithInvalidVals).toHaveLength(0);

    })

})