import { test,expect, } from '@playwright/test'
import { HomePage } from './pages/homePage'
import { CepPage } from './pages/cepPage'

let homePage: HomePage
let cepPage: CepPage

test('cep valido' , async ({ page }) => {
    homePage = new HomePage(page)
    cepPage = new CepPage(page)
    await homePage.go()

    await cepPage.consultarCep('54522', '170')

    const target = page.locator('#glow-ingress-line2')
    await expect(target).toContainText('54522170')

})

test('cep invalido', async ({ page }) => {
    homePage = new HomePage(page)
    cepPage = new CepPage(page)
    await homePage.go()

    await cepPage.consultarCep('00000', '000')

    await cepPage.verificarCep()

})

test('cep vazio', async ({ page}) => {
    homePage = new HomePage(page)
    cepPage = new CepPage(page)
    await homePage.go()

    await cepPage.consultarCep('', '')

    await cepPage.verificarCep()
})