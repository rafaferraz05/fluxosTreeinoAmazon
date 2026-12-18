import { Page, Locator } from '@playwright/test'

export class HomePage {
    readonly page: Page
    readonly campoPesquisa: Locator
    readonly botaoPesquisar: Locator

    constructor(page: Page) {
        this.page = page
        this.campoPesquisa = page.locator('input[placeholder="Pesquisar Amazon.com.br"]')
        this.botaoPesquisar = page.locator('#nav-search-submit-button')
    }

    async go() {
        await this.page.goto('https://www.amazon.com.br/ref=nav_logo')
    }

    async pesquisar(termo: string) {
        await this.campoPesquisa.fill(termo)
        await this.botaoPesquisar.click()
    }
    
}