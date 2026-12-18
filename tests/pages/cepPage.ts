import { Page, Locator, expect } from '@playwright/test'

export class CepPage {
    readonly page: Page
    readonly paginaCep: Locator
    readonly primeiroCampoCep: Locator
    readonly segundoCampoCep: Locator
    readonly botaoDeConfirmar: Locator


    constructor(page: Page) {
        this.page = page
        this.paginaCep = page.locator('#glow-ingress-line1')
        this.primeiroCampoCep = page.locator('input[aria-label="ou insira um CEP do Brasil"]')
        this.segundoCampoCep = page.locator('input[aria-label="insira a segunda parte"]')
        this.botaoDeConfirmar = page.locator('input[aria-labelledby="GLUXZipUpdate-announce"]')
    }

    async consultarCep(termo: string, termo2: string) {
        await this.paginaCep.click()    
        await this.primeiroCampoCep.fill(termo)
        await this.segundoCampoCep.fill(termo2)
        await this.botaoDeConfirmar.click()
    }

    async verificarCep() {
        const target = this.page.locator('#a-popover-content-1')
        await expect(target).toBeVisible()
    }
}
