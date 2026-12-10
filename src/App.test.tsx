import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'

import App from './App'
import { projects } from './portfolio'

describe('Portfolio', () => {
  it('renders every project', () => {
    render(<App />)

    const projectSection = document.getElementById('projects')

    expect(projectSection).toBeInTheDocument()

    for (const project of projects) {
      expect(
        within(projectSection!).getByRole('heading', {
          name: project.name,
        }),
      ).toBeInTheDocument()
    }
  })

  it('renders project links with the correct URLs', () => {
    render(<App />)

    for (const project of projects) {
      if (!project.url) continue

      const link = screen.getByRole('link', {
        name: `View ${project.name} on GitHub (opens in a new tab)`,
      })

      expect(link).toHaveAttribute('href', project.url)
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute(
        'rel',
        'noopener noreferrer',
      )
    }
  })

  it('has navigation links pointing to existing sections', () => {
    render(<App />)

    const navigation = screen.getByRole('navigation', {
      name: 'Main navigation',
    })

    const navigationLinks = within(navigation).getAllByRole('link')

    for (const link of navigationLinks) {
      const href = link.getAttribute('href')

      expect(href).toMatch(/^#/)

      const targetId = href!.slice(1)

      expect(
        document.getElementById(targetId),
      ).toBeInTheDocument()
    }
  })
})
