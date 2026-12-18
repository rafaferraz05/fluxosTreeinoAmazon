import {test, expect} from '@playwright/test'
import { HomePage } from './pages/homePage'

let homePage: HomePage

test('verificar se a amostra do livro esta disponivel', async ({ page }) => {
    homePage = new HomePage(page)
    await homePage.go()
    /* const target =  page.locator('select[aria-describedby="searchDropdownDescription"]')
    await target.selectOption('search-alias=stripbooks') */
    await homePage.pesquisar('livro A hora da estrela: Edição comemorativa')

    await page.locator('h2[aria-label="A hora da estrela: Edição comemorativa"]').click()
    const target2 =  page.locator('#pbooksReadSampleButton-announce')
    await expect(target2).toBeVisible()
})
test('verificar se a asmotra por audio esta disponivel', async ({ page}) => {
     homePage = new HomePage(page)
    await homePage.go()
    /* const target =  page.locator('select[aria-describedby="searchDropdownDescription"]')
    await target.selectOption('search-alias=stripbooks') */
    await homePage.pesquisar('livro A hora da estrela: Edição comemorativa')
    
    await page.locator('h2[aria-label="A hora da estrela: Edição comemorativa"]').click()
    const target2 =  page.locator('#audibleBooksCloudPlayerStack')
    await expect(target2).toBeVisible()

})