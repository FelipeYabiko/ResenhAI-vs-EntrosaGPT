import { readFileSync } from "node:fs";
import { join } from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { CNPJS_EMPRESAS_GRANDES, CNPJS_FICTICIOS } from "../src/lib/cnpjs-demo";

const API = "http://localhost:8000";

test("a lista da tela tem exatamente os CNPJs que a API aceita na demo", () => {
  const fixture = JSON.parse(readFileSync(join(__dirname, "..", "..", "fixtures", "cnpjs_demo.json"), "utf-8"));
  const daApi = (fixture.cnpjs as { cnpj: string }[]).map((c) => c.cnpj).sort();
  const naTela = [...CNPJS_FICTICIOS, ...CNPJS_EMPRESAS_GRANDES].map((c) => c.cnpj).sort();
  expect(naTela).toEqual(daApi);
});

test("escolher um CNPJ da lista preenche o campo e leva ao faturamento", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Ver os CNPJs que funcionam na demonstração").click();
  await page.getByRole("button", { name: /Salão Beleza Pura/ }).click();
  await expect(page.getByLabel("CNPJ")).toHaveValue("98.765.433/0001-32");
  await expect(page.getByLabel("Faturamento mensal estimado")).toBeFocused();
  await expect(page.locator("form").getByRole("status")).toContainText("CNPJ preenchido: Salão Beleza Pura");
});

test("CNPJ fora da demo abre a lista sozinha", async ({ page }) => {
  await page.route(`${API}/v1/consultas`, (rota) =>
    rota.fulfill({
      status: 422,
      contentType: "application/json",
      body: JSON.stringify({
        erro: {
          codigo: "cnpj_fora_da_demo",
          mensagem: "Na demonstração, só os CNPJs da lista de exemplo podem ser consultados.",
        },
      }),
    }),
  );
  await page.goto("/");
  await page.getByLabel("CNPJ").fill("66914015000173");
  await page.getByLabel("Faturamento mensal estimado").fill("10.000");
  await page.getByRole("button", { name: "Analisar" }).click();
  await expect(page.locator("form").getByRole("alert")).toContainText("lista de exemplo");
  await expect(page.getByLabel("CNPJ")).toBeFocused();
  await expect(page.getByRole("button", { name: /Mercadinho Boa Vista/ })).toBeVisible();

  await page.getByRole("button", { name: /Mercadinho Boa Vista/ }).click();
  await expect(page.getByLabel("CNPJ")).toHaveValue("98.765.432/0001-98");
  await expect(page.locator("form").getByRole("alert")).toHaveCount(0);
});

test("lista aberta passa na checagem automática de acessibilidade", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Ver os CNPJs que funcionam na demonstração").click();
  await expect(page.getByRole("heading", { name: /Empresas fictícias/ })).toBeVisible();
  const resultado = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(resultado.violations).toEqual([]);
});
