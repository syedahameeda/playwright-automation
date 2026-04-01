import {Page} from "@playwright/test";
export default class payment{

    constructor(public page:Page){
    }
    async payment(name:string,num:string,cv:string,mon:string,yr:string){
        await this.page.locator('input[name="name_on_card"]').fill(name);
        await this.page.locator('input[name="card_number"]').fill(num);
        await this.page.getByRole('textbox', { name: 'ex.' }).fill(cv);
        await this.page.getByRole('textbox', { name: 'MM' }).fill(mon);
        await this.page.getByRole('textbox', { name: 'YYYY' }).fill(yr);
    }
    async place(){
        await this.page.getByRole('button', { name: 'Pay and Confirm Order' }).click();

    }
};