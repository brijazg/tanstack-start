import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@tanstack/react-router', () => ({
  Link: ({
    children,
    to,
    onClick,
  }: {
    children: React.ReactNode
    to: string
    onClick?: () => void
  }) => (
    <a href={to} onClick={onClick}>
      {children}
    </a>
  ),
}))

import Header from './Header'

afterEach(cleanup)

describe('Header navigation', () => {
  it('opens and closes the mobile navigation and restores focus', async () => {
    render(<Header />)

    const openButton = screen.getByRole('button', { name: 'Open menu' })
    fireEvent.click(openButton)

    expect(openButton.getAttribute('aria-expanded')).toBe('true')
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Close menu' }),
    )
    expect(document.querySelector('#site-navigation')?.hasAttribute('inert')).toBe(
      false,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Close menu' }))

    expect(openButton.getAttribute('aria-expanded')).toBe('false')
    await waitFor(() => expect(document.activeElement).toBe(openButton))
    expect(document.querySelector('#site-navigation')?.hasAttribute('inert')).toBe(
      true,
    )
  })

  it('closes the drawer when Escape is pressed', () => {
    render(<Header />)

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    fireEvent.keyDown(document, { key: 'Escape' })

    expect(
      screen.getByRole('button', { name: 'Open menu' }).getAttribute(
        'aria-expanded',
      ),
    ).toBe('false')
  })
})
