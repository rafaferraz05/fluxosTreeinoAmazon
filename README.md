# 🛒 fluxosTreeinoAmazon

[![Playwright Tests](https://github.com/rafaferraz05/fluxosTreeinoAmazon/actions/workflows/playwright.yml/badge.svg)](https://github.com/rafaferraz05/fluxosTreeinoAmazon/actions/workflows/playwright.yml)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=githubactions&logoColor=white)

Projeto de **treino em automação de testes end-to-end (E2E)** com [Playwright](https://playwright.dev/) e TypeScript, usando o site da [Amazon Brasil](https://www.amazon.com.br) como alvo. A ideia foi colocar em prática conceitos de automação de testes — como o padrão **Page Object Model** — e configurar uma pipeline de **Integração Contínua (CI)** com GitHub Actions.

> ⚠️ Projeto com fins exclusivamente educacionais. Não tem nenhuma relação com a Amazon.

---

## 📑 Sumário

- [Sobre o projeto](#-sobre-o-projeto)
- [Tecnologias](#-tecnologias)
- [Estrutura de pastas](#-estrutura-de-pastas)
- [Cenários de teste](#-cenários-de-teste)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Executando os testes](#-executando-os-testes)
- [Relatório de testes](#-relatório-de-testes)
- [Integração Contínua (CI)](#-integração-contínua-ci)
- [Aprendizados e pontos de atenção](#-aprendizados-e-pontos-de-atenção)
- [Próximos passos](#-próximos-passos)
- [Autor](#-autor)

---

## 💡 Sobre o projeto

Os testes simulam fluxos reais de um usuário na Amazon Brasil:

- 🔍 Pesquisar produtos
- 🛒 Adicionar e remover itens do carrinho
- 📍 Informar CEP de entrega (válido, inválido e vazio)
- 📖 Verificar amostras de livros (leitura e áudio)

O objetivo principal foi praticar:

- Escrita de testes E2E com **Playwright Test**
- Organização do código com **Page Object Model (POM)**
- Uso de **locators** e **assertions** (`toBeVisible`, `toContainText`, `toHaveText`)
- Execução automática dos testes a cada push/PR com **GitHub Actions**

---

## 🛠 Tecnologias

| Tecnologia | Uso |
| --- | --- |
| [Playwright](https://playwright.dev/) | Framework de testes E2E |
| [TypeScript](https://www.typescriptlang.org/) | Linguagem dos testes |
| [Node.js](https://nodejs.org/) | Ambiente de execução |
| [GitHub Actions](https://docs.github.com/actions) | Pipeline de CI |

---

## 📁 Estrutura de pastas

```
fluxosTreeinoAmazon/
├── .github/
│   └── workflows/
│       └── playwright.yml      # Pipeline de CI no GitHub Actions
├── tests/
│   ├── pages/                  # Page Objects
│   │   ├── homePage.ts         # Página inicial: navegação e pesquisa
│   │   └── cepPage.ts          # Modal de CEP: preenchimento e validação
│   ├── carrinho.spec.ts        # Testes do carrinho
│   ├── cep.spec.ts             # Testes de CEP
│   ├── livro.spec.ts           # Testes de amostras de livros
│   └── example.spec.ts         # Exemplo padrão do Playwright (comentado)
├── playwright.config.ts        # Configuração do Playwright
├── package.json
└── README.md
```

### Page Object Model

As interações com as páginas ficam isoladas em classes dentro de `tests/pages/`, deixando os testes mais legíveis e fáceis de manter:

- **`HomePage`** → `go()` abre a Amazon Brasil e `pesquisar(termo)` faz uma busca.
- **`CepPage`** → `consultarCep(parte1, parte2)` preenche o CEP e `verificarCep()` valida a mensagem de erro.

```ts
test('cep valido', async ({ page }) => {
  const homePage = new HomePage(page)
  const cepPage = new CepPage(page)

  await homePage.go()
  await cepPage.consultarCep('54522', '170')

  await expect(page.locator('#glow-ingress-line2')).toContainText('54522170')
})
```

---

## ✅ Cenários de teste

### 🛒 Carrinho — `carrinho.spec.ts`

| Cenário | Resultado esperado |
| --- | --- |
| Adicionar no carrinho | Contador do carrinho exibe `1` |
| Remover do carrinho | Mensagem de item removido é exibida |

### 📍 CEP — `cep.spec.ts`

| Cenário | Resultado esperado |
| --- | --- |
| CEP válido | Endereço de entrega atualizado com o CEP informado |
| CEP inválido (`00000-000`) | Mensagem de erro é exibida |
| CEP vazio | Mensagem de erro é exibida |

### 📖 Livros — `livro.spec.ts`

| Cenário | Resultado esperado |
| --- | --- |
| Amostra de leitura disponível | Botão de amostra visível |
| Amostra em áudio disponível | Player de áudio visível |

---

## 📋 Pré-requisitos

- [Node.js](https://nodejs.org/) (versão LTS recomendada)
- [Git](https://git-scm.com/)

---

## ⚙️ Instalação

```bash
# Clone o repositório
git clone https://github.com/rafaferraz05/fluxosTreeinoAmazon.git

# Entre na pasta
cd fluxosTreeinoAmazon

# Instale as dependências
npm ci

# Instale os navegadores do Playwright
npx playwright install --with-deps
```

---

## ▶️ Executando os testes

```bash
# Rodar todos os testes (modo headless)
npx playwright test

# Rodar com o navegador visível
npx playwright test --headed

# Rodar um arquivo específico
npx playwright test tests/cep.spec.ts

# Abrir o modo interativo (UI Mode)
npx playwright test --ui

# Rodar em modo debug
npx playwright test --debug
```

Os testes rodam no **Chromium** (Desktop Chrome). Firefox, WebKit e navegadores mobile já estão prontos no `playwright.config.ts`, só que comentados.

---

## 📊 Relatório de testes

Depois da execução, o Playwright gera um relatório HTML em `playwright-report/`. Para abrir:

```bash
npx playwright show-report
```

---

## 🔄 Integração Contínua (CI)

O workflow [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml) roda os testes automaticamente a cada **push** ou **pull request** nas branches `main`/`master`.

Etapas da pipeline:

1. Checkout do código
2. Configuração do Node.js (LTS)
3. Instalação das dependências (`npm ci`)
4. Instalação dos navegadores do Playwright
5. Execução dos testes
6. Upload do relatório HTML como artefato (guardado por 30 dias)

No ambiente de CI, a configuração aplica:

- **2 retries** para testes que falharem
- **1 worker** (execução sem paralelismo)
- **`forbidOnly`**: a build falha se algum `test.only` ficar no código
- **Trace** coletado na primeira tentativa de retry, para facilitar a investigação

O relatório de cada execução pode ser baixado na aba **Actions** do repositório.

---

## 🧠 Aprendizados e pontos de atenção

Como os testes rodam contra um site real em produção, alguns comportamentos merecem atenção:

- **Dados dinâmicos**: produtos, títulos e preços mudam com o tempo, então locators baseados em `aria-label` de produtos específicos podem quebrar.
- **Popups variáveis**: no teste de remoção do carrinho, um modal de garantia aparece em algumas execuções (por exemplo, no modo debug) e em outras não.
- **Proteções anti-bot**: sites grandes podem exibir captcha ou bloquear acessos automatizados, principalmente a partir de servidores de CI.

---

## 🚀 Próximos passos

- [ ] Adicionar scripts no `package.json` (ex.: `npm test`)
- [ ] Usar `baseURL` no `playwright.config.ts`
- [ ] Preferir locators semânticos (`getByRole`, `getByText`) em vez de classes CSS
- [ ] Criar um Page Object para o carrinho e para a página de produto
- [ ] Habilitar Firefox e WebKit

---

## 👤 Autor

Feito por **[rafaferraz05](https://github.com/rafaferraz05)** como projeto de estudo. 🚀
