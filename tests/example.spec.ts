import { test, expect } from '@playwright/test';

// 1. Тест: Успішний логін
test('Login successful', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');
  await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
});

// 2. Тест: Чекбокси
test('Check first checkbox', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  const firstCheckbox = page.locator('input[type="checkbox"]').first();
  await firstCheckbox.check();
  await expect(firstCheckbox).toBeChecked();
});

// 3. Тест: Випадаючий список
test('Select Option 1 from dropdown', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');
  const dropdown = page.locator('#dropdown');
  await dropdown.selectOption('1');
  await expect(dropdown).toHaveValue('1');
});

// 4. Тест: Додавання та видалення елементів
test('Add and remove element', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');
  await page.click('button[onclick="addElement()"]'); 
  const deleteButton = page.locator('.added-manually');
  await expect(deleteButton).toBeVisible();
  await deleteButton.click(); 
  await expect(deleteButton).toBeHidden();
});

// 5. Тест: Наведення мишки (Ховер)
test('Hover over user avatar', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/hovers');
  const firstAvatar = page.locator('.figure').first();
  await firstAvatar.hover(); 
  await expect(page.locator('h5').first()).toHaveText('name: user1');
});