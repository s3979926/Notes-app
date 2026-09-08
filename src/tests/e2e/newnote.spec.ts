import { test, expect } from '@playwright/test';

test('test', async ({ page, browserName }) => {
  const noteTitle = `E2E Test ${browserName}`;

  // Go to http://localhost:3000/
  await page.goto('http://localhost:3000/');

  // Click text=New Note
  await page.getByRole('link', { name: 'New Note', exact: true }).click();
  await expect(page).toHaveURL('http://localhost:3000/new');

  // Click [placeholder="Enter Note Title"]
  await page.locator('[placeholder="Enter Note Title"]').click();

  // Fill [placeholder="Enter Note Title"]
  await page.locator('[placeholder="Enter Note Title"]').fill(noteTitle);

  // Press Tab
  await page.locator('[placeholder="Enter Note Title"]').press('Tab');

  // Fill textarea[name="description"]
  await page.locator('textarea[name="description"]').fill('E2E Description');

  // Click text=Save
  await page.locator('text=Save').click();
  await expect(page).toHaveURL('http://localhost:3000/');

  // Click text=Delete
  // Delete only the note created by this test
  const e2eNote = page.locator('.card').filter({ hasText: noteTitle });
  await e2eNote.getByRole('button', { name: 'Delete' }).click();
  await expect(page).toHaveURL('http://localhost:3000/');

});