import { render, screen, fireEvent } from '@testing-library/react'
import IntroAnimation from '../components/IntroAnimation'

jest.useFakeTimers()

test('renders and can be skipped', () => {
  const onSkip = jest.fn()
  render(<IntroAnimation onSkip={onSkip} />)
  expect(screen.getByRole('button', { name: 'تخطى' })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'تخطى' }))
  expect(onSkip).toHaveBeenCalled()
})