import {Page} from "@playwright/test";
export default class checkout{

    constructor(public page:Page){
    }
    async checkout(){
        await this.page.getByText('Proceed To Checkout').click();
    }
};