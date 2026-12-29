import { expect, test, type Page } from "@playwright/test";

// falharia em qualquer erro de JavaScript, inclusive de hidratação
const erros = new WeakMap<Page, string[]>();
test.beforeEach(async ({ page }) => {
  const lista: string[] = [];
  erros.set(page, lista);
  page.on("pageerror", (e) => lista.push(e.message));
  page.on("console", (m) => m.type() === "error" && lista.push(m.text()));
  await page.goto("/");
  await expect(page).toHaveURL(/\/metodo-alta$/);
});
test.afterEach(({ page }) => expect(erros.get(page)).toEqual([]));

test("não rola para o lado e os links internos existem", async ({ page }) => {
  const r = await page.evaluate(() => ({
    sobra: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    quebrados: [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href")!).filter((h) => !document.getElementById(h.slice(1))),
  }));
  expect(r).toEqual({ sobra: 0, quebrados: [] });
});

test("perfil percorre as etapas e obedece ao toque", async ({ page }) => {
  const etapa = page.getByTestId("etapa");
  await page.getByRole("button", { name: "Troca" }).click();
  await expect(etapa).toContainText("Troca.");
  await page.waitForTimeout(3000);
  await expect(etapa).toContainText("Troca.");
  await page.getByRole("button", { name: "Alcance" }).click();
  await expect(etapa).toContainText("Alcance.");
});

test("perfil começa sozinho quando aparece na tela", async ({ page }) => {
  const etapa = page.getByTestId("etapa");
  await etapa.scrollIntoViewIfNeeded();
  await expect(etapa).toContainText("Arrumar a base.", { timeout: 6000 });
});

test("triagem indica a etapa da primeira resposta não", async ({ page }) => {
  const ficha = page.getByTestId("ficha");
  const perguntas = page.locator("#triagem [role=group]");
  const casos: [number, string][] = [[0, "Arrumar a base"], [1, "Arrumar a base"], [2, "Linguagem"], [3, "Troca"], [4, "Alcance"], [-1, "bem cuidado"]];
  for (const [nao, esperado] of casos) {
    for (let i = 0; i < 5; i++) await perguntas.nth(i).getByRole("button", { name: i === nao ? "Não" : "Sim" }).click();
    await expect(ficha.getByRole("heading")).toContainText(esperado);
    await ficha.getByRole("button", { name: "Refazer" }).click();
    await expect(ficha).toContainText("São 5 perguntas");
  }
});

test("exercício monta a frase", async ({ page }) => {
  await page.getByRole("textbox", { name: "Quem você é" }).fill("nutricionista");
  await page.getByRole("textbox", { name: "Quem você atende" }).fill("gestantes");
  await page.getByRole("textbox", { name: "Com o que você ajuda" }).fill("a comer com tranquilidade.");
  await expect(page.getByTestId("frase")).toHaveText("Sou nutricionista, atendo gestantes e ajudo a comer com tranquilidade.");
});

test("oferta troca o pagamento e não cobra nada", async ({ page }) => {
  const oferta = page.getByTestId("oferta");
  await expect(oferta).toContainText("6x de R$ 33,17");
  await oferta.getByRole("button", { name: "Pix" }).click();
  await expect(oferta).toContainText("R$ 179,10");
  await oferta.getByRole("button", { name: "Quero o Método ALTA" }).click();
  await expect(oferta.getByRole("status")).toContainText("Nada foi cobrado");
  await expect(page).toHaveURL(/\/metodo-alta$/);
});

test("grade tem 28 aulas e abre os módulos", async ({ page }) => {
  await expect(page.getByTestId("grade").locator("li")).toHaveCount(28);
  await page.getByText("7. Plano de alta").click();
  await expect(page.getByText("Sua alta: constância e autonomia")).toBeVisible();
});

test("páginas legais abrem pelo rodapé", async ({ page }) => {
  for (const nome of ["Termos de uso", "Política de privacidade", "Política de reembolso"]) {
    await page.goto("/metodo-alta");
    await page.locator("footer").getByRole("link", { name: nome }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(nome);
  }
});

test("prévia fica fora do Google", async ({ page, request }) => {
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
});

test("logo respeita o tamanho mínimo do manual", async ({ page }) => {
  const logos = page.getByRole("img", { name: /mentoria e estratégia digital/ });
  await expect(logos).toHaveCount(2);
  for (const logo of await logos.all()) expect((await logo.boundingBox())!.width).toBeGreaterThanOrEqual(160);
});
