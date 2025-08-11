import { render, screen, fireEvent } from '@testing-library/react'
import IntroAnimation from '@/components/IntroAnimation'

test('renders skip button and hides on click', () => {
  render(<IntroAnimation />)
  const skip = screen.getByText('تخطّي')
  expect(skip).toBeInTheDocument()
  fireEvent.click(skip)
  expect(skip).not.toBeInTheDocument()
})