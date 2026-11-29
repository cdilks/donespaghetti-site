import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { App } from './App'
import { apps, company, listedApps } from './content/site'
import { render as renderToHtml } from './entry-server'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('routes', () => {
  it('renders the home page with every app linked to Google Play', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(company.tagline)
    for (const link of screen.getAllByRole('link', { name: 'Get it on Google Play' })) {
      expect(link).toHaveAttribute('href', expect.stringContaining('play.google.com'))
    }
  })

  it('shows each app with its features and price note, plus a contact email', () => {
    renderAt('/')
    for (const app of listedApps) {
      expect(screen.getByRole('heading', { level: 3, name: app.name })).toBeInTheDocument()
      for (const feature of app.features) expect(screen.getByText(feature)).toBeInTheDocument()
      expect(screen.getByText(app.pricing)).toBeInTheDocument()
    }
    expect(document.getElementById('apps')).not.toBeNull()
    expect(document.getElementById('contact')).not.toBeNull()
    expect(screen.getAllByRole('link', { name: company.email })[0]).toHaveAttribute(
      'href',
      `mailto:${company.email}`,
    )
  })

  it('header shows the brand name and marks the current legal page', () => {
    renderAt('/privacy-policy')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(screen.getByRole('link', { name: `${company.name} home` })).toHaveTextContent(company.name)
    expect(nav.querySelector('[aria-current="page"]')).toHaveTextContent('Privacy')
    for (const name of ['Apps', 'Privacy', 'Terms', 'Contact']) {
      expect(screen.getByRole('link', { name })).toBeInTheDocument()
    }
  })

  it.each([
    ['/privacy-policy', 'Privacy Policy'],
    ['/terms-of-service', 'Terms of Service'],
    ['/brasa/delete-account', 'Delete your Brasa account'],
    ['/mileage/delete-account', 'Delete your Mileage account'],
  ])('%s renders %s with the contact email', (path, heading) => {
    renderAt(path)
    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: company.email }).length).toBeGreaterThan(0)
  })

  it('lists unlisted apps in the Privacy Policy but not on the home page', () => {
    const unlisted = apps.filter((app) => !app.playUrl)
    expect(unlisted.length).toBeGreaterThan(0)
    const { unmount } = renderAt('/')
    for (const app of unlisted) expect(screen.queryByText(app.name)).toBeNull()
    unmount()
    renderAt('/privacy-policy')
    for (const app of apps) {
      expect(screen.getByRole('heading', { level: 3, name: app.name })).toBeInTheDocument()
    }
  })

  it('renders a not-found page for unknown paths', () => {
    renderAt('/nope')
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/')
  })
})

describe('legal content', () => {
  it('Brasa delete-account page offers a prefilled email request route', () => {
    renderAt('/brasa/delete-account')
    const request = screen
      .getAllByRole('link', { name: company.email })
      .find((a) => a.getAttribute('href')?.includes('subject='))
    expect(request).toHaveAttribute(
      'href',
      `mailto:${company.email}?subject=${encodeURIComponent('Brasa account deletion request')}`,
    )
  })

  it('Mileage delete-account page gives the in-app steps and a prefilled email request', () => {
    renderAt('/mileage/delete-account')
    expect(screen.getByText(/Settings → Delete account/)).toBeInTheDocument()
    expect(screen.getByText(/within 30 days/)).toBeInTheDocument()
    expect(
      screen
        .getAllByRole('link', { name: company.email })
        .some(
          (a) =>
            a.getAttribute('href') ===
            `mailto:${company.email}?subject=${encodeURIComponent('Mileage account deletion request')}`,
        ),
    ).toBe(true)
  })

  it('Privacy Policy links each app with sign-in to its account deletion page', () => {
    renderAt('/privacy-policy')
    for (const app of apps.filter((a) => a.deleteAccountPath)) {
      expect(
        screen.getByRole('link', { name: `How to delete your ${app.name} account` }),
      ).toHaveAttribute('href', app.deleteAccountPath)
    }
  })

  it.each(['/privacy-policy', '/terms-of-service', '/brasa/delete-account', '/mileage/delete-account'])(
    '%s has no unfilled template placeholders',
    (path) => {
      const html = renderToHtml(path)
      expect(html).not.toMatch(/\[(Your|Insert)[^\]]*\]/i)
      expect(html).toContain(company.legalName)
    },
  )

  it('every in-page table-of-contents link has a target section', () => {
    for (const path of [
      '/privacy-policy',
      '/terms-of-service',
      '/brasa/delete-account',
      '/mileage/delete-account',
    ]) {
      const { container, unmount } = renderAt(path)
      const anchors = container.querySelectorAll<HTMLAnchorElement>('.toc a')
      expect(anchors.length).toBeGreaterThan(0)
      for (const a of anchors) {
        expect(container.querySelector(a.getAttribute('href')!)).not.toBeNull()
      }
      unmount()
    }
  })
})
