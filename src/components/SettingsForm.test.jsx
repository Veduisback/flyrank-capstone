import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import SettingsForm from './SettingsForm'

describe('SettingsForm Component', () => {
  it('renders with default initial values', () => {
    render(<SettingsForm />)

    const displayNameInput = screen.getByLabelText(/display name/i)
    const emailInput = screen.getByLabelText(/email address/i)
    const themeSelect = screen.getByLabelText(/theme preference/i)

    expect(displayNameInput).toHaveValue('')
    expect(emailInput).toHaveValue('')
    expect(themeSelect).toHaveValue('system')
  })

  it('populates initialValues when provided', () => {
    const initialValues = {
      displayName: 'Alex Smith',
      email: 'alex@example.com',
      theme: 'dark',
    }

    render(<SettingsForm initialValues={initialValues} />)

    expect(screen.getByLabelText(/display name/i)).toHaveValue('Alex Smith')
    expect(screen.getByLabelText(/email address/i)).toHaveValue('alex@example.com')
    expect(screen.getByLabelText(/theme preference/i)).toHaveValue('dark')
  })

  it('shows required error messages on empty form submission', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn()
    render(<SettingsForm onSubmit={handleSubmit} />)

    const submitBtn = screen.getByRole('button', { name: /save settings/i })
    await user.click(submitBtn)

    expect(screen.getByText('Display name is required')).toBeInTheDocument()
    expect(screen.getByText('Email address is required')).toBeInTheDocument()
    expect(handleSubmit).not.toHaveBeenCalled()
  })

  it('validates whitespace-only display name', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    const displayNameInput = screen.getByLabelText(/display name/i)
    await user.type(displayNameInput, '   ')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByText('Display name is required')).toBeInTheDocument()
  })

  it('validates minimum length for display name (< 2 characters)', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    const displayNameInput = screen.getByLabelText(/display name/i)
    await user.type(displayNameInput, ' A ')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByText('Display name must be at least 2 characters')).toBeInTheDocument()
  })

  it('validates maximum length for display name (> 50 characters)', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    const displayNameInput = screen.getByLabelText(/display name/i)
    const longName = 'A'.repeat(51)
    await user.type(displayNameInput, longName)
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByText('Display name must not exceed 50 characters')).toBeInTheDocument()
  })

  it('validates invalid email format', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    const emailInput = screen.getByLabelText(/email address/i)
    await user.type(emailInput, 'invalid-email-address')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument()
  })

  it('submits successfully when form values are valid and trims whitespace', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn()

    render(<SettingsForm onSubmit={handleSubmit} />)

    const displayNameInput = screen.getByLabelText(/display name/i)
    const emailInput = screen.getByLabelText(/email address/i)
    const themeSelect = screen.getByLabelText(/theme preference/i)
    const submitBtn = screen.getByRole('button', { name: /save settings/i })

    await user.type(displayNameInput, '  Jane Doe  ')
    await user.type(emailInput, '  jane.doe@example.com  ')
    await user.selectOptions(themeSelect, 'dark')

    await user.click(submitBtn)

    expect(screen.queryByText(/is required/i)).not.toBeInTheDocument()
    expect(screen.getByText('Settings saved successfully!')).toBeInTheDocument()

    expect(handleSubmit).toHaveBeenCalledTimes(1)
    expect(handleSubmit).toHaveBeenCalledWith({
      displayName: 'Jane Doe',
      email: 'jane.doe@example.com',
      theme: 'dark',
    })
  })

  it('supports full keyboard-only interaction', async () => {
    const user = userEvent.setup()
    const handleSubmit = vi.fn()

    render(<SettingsForm onSubmit={handleSubmit} />)

    const displayNameInput = screen.getByLabelText(/display name/i)
    displayNameInput.focus()
    expect(displayNameInput).toHaveFocus()

    await user.keyboard('Sam')
    await user.keyboard('{Tab}')

    const emailInput = screen.getByLabelText(/email address/i)
    expect(emailInput).toHaveFocus()
    await user.keyboard('sam@example.com')
    await user.keyboard('{Tab}')

    const themeSelect = screen.getByLabelText(/theme preference/i)
    expect(themeSelect).toHaveFocus()
    await user.selectOptions(themeSelect, 'light')
    await user.keyboard('{Tab}')

    const submitBtn = screen.getByRole('button', { name: /save settings/i })
    expect(submitBtn).toHaveFocus()
    await user.keyboard('{Enter}')

    expect(screen.getByText('Settings saved successfully!')).toBeInTheDocument()
    expect(handleSubmit).toHaveBeenCalledWith({
      displayName: 'Sam',
      email: 'sam@example.com',
      theme: 'light',
    })
  })

  it('sets accessibility attributes aria-invalid and aria-describedby on errors', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    const displayNameInput = screen.getByLabelText(/display name/i)
    expect(displayNameInput).toHaveAttribute('aria-invalid', 'false')
    expect(displayNameInput).not.toHaveAttribute('aria-describedby')

    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(displayNameInput).toHaveAttribute('aria-invalid', 'true')
    expect(displayNameInput).toHaveAttribute('aria-describedby', 'displayName-error')

    const errorContainer = document.getElementById('displayName-error')
    expect(errorContainer).toBeInTheDocument()
    expect(errorContainer).toHaveTextContent('Display name is required')
  })
})
