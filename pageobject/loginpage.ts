import {Page} from "@playwright/test";
export default class Loginpage{

    constructor(public page:Page){
    }
    async navigate(url:any){
        await this.page.goto(url);
    }
    async username(username:any){
        await this.page.getByRole('textbox', { name: 'E-Mail Address' }).fill(username);
    }
        async password(password:any){
await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
        }
        async submitbtn(){
            await this.page.getByRole('button', { name: 'Login' }).click();

        }

        async login(username:string,password:string){
            await this.username(username);
            await this.password(password);
            await this.submitbtn();
            
        }
    }
;