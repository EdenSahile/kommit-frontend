import { test, expect } from '@playwright/test'
import { fieldByLabel, uniqueEmail } from './helpers'

test.describe('Bouton signup en chargement (RM17)', () => {
  test('RM17 -- pendant l\'appel API signup, le bouton est désactivé avec un spinner', async ({
    page,
  }) => {
    const user = {
      name: 'Marc',
      email: uniqueEmail('marc-signup-loading'),
      password: 'Password1234',
    }

    await page.route('**/sign-up/email', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      await route.continue()
    })

    await page.goto('/signup')
    await fieldByLabel(page, 'Prénom*').fill(user.name)
    await fieldByLabel(page, 'Email*').fill(user.email)
    await fieldByLabel(page, 'Mot de passe*').fill(user.password)

    await page.getByRole('button', { name: 'Créer un compte' }).click()

    await expect(page.getByText('Créer un compte', { exact: true })).toHaveCount(0)
    await expect(
      page.getByRole('button', { name: 'Création du compte en cours' })
    ).toBeDisabled()

    await expect(page).toHaveURL('/')
  })
})
