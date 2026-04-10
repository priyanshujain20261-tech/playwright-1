import { test,expect } from '@playwright/test';
import { log } from '../helpers/logger.js';
import HomePage from '../page-objects/nopcommerce.home.page.js'
import dotenv from 'dotenv'
dotenv.config()

test("Login to Nopcommerce web App",async({page}) => {
    
    const url = process.env.NOPCOMMERCE_TEST_URL;
    const username = process.env.NOPCOMMERCE_TEST_USERNAME;
    const password = process.env.NOPCOMMERCE_TEST_PASSWORD;

    if (!url || !username || !password) {
        throw new Error('Environment variables NOPCOMMERCE_TEST_URL, NOPCOMMERCE_TEST_USERNAME, and NOPCOMMERCE_TEST_PASSWORD must be set');
    }

    const homePage = new HomePage(page);

    //Login
    await homePage.loginToNopeCommerceApp(url, username, password)

});