import {Page} from "@playwright/test";
export default class addtocart{

    constructor(public page:Page){
    }
    async navigate(url:string){
        await this.page.goto(url);
    }
    async product(){
        await this.page.getByRole('link', { name: ' Products' }).click();
        const adClose = this.page.locator('button[aria-label="Close"], .close, #dismiss-button');

if (await adClose.isVisible({ timeout: 2000 }).catch(() => false)) {
  await adClose.click();
}
       // await this.page.getByText('Close').click();
        const product = this.page.locator('.product-image-wrapper').first();
await product.hover();

        await product.locator('.btn.btn-default.add-to-cart').first().click();
        await this.page.getByRole('link', { name: 'View Cart' }).click();

    }
}
