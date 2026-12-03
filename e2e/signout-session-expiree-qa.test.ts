import { test, expect } from '@playwright/test'
import {
  API_BASE_URL,
  ARRIVAL_TOAST_PATTERN,
  SESSION_COOKIE_NAME,
  TOAST_ABSENCE_TIMEOUT,
  signUpViaUi,
  uniqueEmail,
} from './helpers'

// En HTTPS, Better Auth préfixe le cookie de session par `__Secure-`. Le déploiement
// QA est en HTTPS, le développement local en HTTP : le nom se relève donc sur les
// cookies réellement posés plutôt que de se fixer en dur.
test.describe('Session expirée en QA (RM31)', () => {
  test('RM31 -- session expirée : accueil non connecté et silencieux', async ({
    page,
    context,
  }) => {
    const user = {
      name: 'Marc',
      email: uniqueEmail('marc-session-expiree-qa'),
      password: 'Password1234',
    }
    await signUpViaUi(page, user)
    await expect(
      page.getByText(`Quoi de neuf aujourd'hui, ${user.name} ?`)
    ).toBeVisible()

    const cookies = await context.cookies(API_BASE_URL)
    const sessionCookieName = cookies
      .map((cookie) => cookie.name)
      .find((name) => name.endsWith(SESSION_COOKIE_NAME))

    expect(
      sessionCookieName,
      `un cookie se terminant par ${SESSION_COOKIE_NAME} doit être posé avant de pouvoir expirer`
    ).toBeDefined()
    await context.clearCookies({ name: sessionCookieName })

    await page.reload()

    await expect(
      page.getByText('Prêt(e) pour ton daily standup ?')
    ).toBeVisible()
    await expect(page.getByRole('link', { name: 'Se connecter' })).toBeVisible()
    await expect(
      page.getByRole('link', { name: 'Créer un compte' })
    ).toBeVisible()

    await expect(page.getByText(ARRIVAL_TOAST_PATTERN)).toHaveCount(0, {
      timeout: TOAST_ABSENCE_TIMEOUT,
    })
  })
})
