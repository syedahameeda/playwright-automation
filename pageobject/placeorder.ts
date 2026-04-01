import {Page} from "@playwright/test";
export default class placeorder{

    constructor(public page:Page){
    }
    async placeorder(){
        await this.page.getByRole('link', { name: 'Place Order' }).click();
    }
};