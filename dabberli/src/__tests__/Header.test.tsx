import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Header from '../components/Header'

const renderWithRouter = (ui: React.ReactNode) => render(<BrowserRouter>{ui}</BrowserRouter>)

test('renders search input and button', () => {
  renderWithRouter(<Header />)
  expect(screen.getByPlaceholderText('ابحث عن خدمة أو مهنة')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'ابحث الآن' })).toBeInTheDocument()
})