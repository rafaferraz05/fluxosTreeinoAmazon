import { test, expect } from '@playwright/test';
import { HomePage } from './pages/homePage';

let homePage: HomePage

test('adicionar no carrinho', async ({ page }) => {
    homePage = new HomePage(page)
    await homePage.go()

    await homePage.pesquisar('funko naruto')
    await page.locator('h2[aria-label="Candide, Funko POP! Naruto Uzumaki Shuriken Chase, Naruto Shippuden - 11 cm"]').click()
    await page.locator('input[id="add-to-cart-button"]').click()

    const target = page.locator('span[class="nav-cart-count nav-cart-1 nav-progressive-attribute nav-progressive-content"]')
    await expect(target).toContainText('1')
})

test('remover do carrinho', async ({ page}) => {
    homePage = new HomePage(page)
    await homePage.go()

    await homePage.pesquisar('ps5')
    await page.locator(`h2[aria-label="PlayStation®5 Edição Digital – Marvel's Wolverine Pacote de Edição Limitada Amarelo"]`).click()
    await page.locator('input[id="add-to-cart-button"]').click()
    /* await page.locator('i[id="attach-warranty-close-icon"]').click() */ //quando eu rodo no debug ele precisa dessa linha, quando eu rodo sem o debug ele não precisa
    await page.locator('span[class="nav-cart-count nav-cart-1 nav-progressive-attribute nav-progressive-content"]').click()
    await page.locator('span[class="a-icon a-icon-small-trash"]').click()

    const target = page.locator('div[class="sc-list-item-removed-msg-delete a-padding-medium"]')
    await expect(target).toHaveText(` PlayStation®5 Edição Digital – Marvel's Wolverine Pacote de Ediç... Abre em uma nova aba foi  removido de Carrinho de compras. `)

})

