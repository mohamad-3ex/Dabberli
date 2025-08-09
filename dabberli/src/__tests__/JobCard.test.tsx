import { render, screen } from '@testing-library/react'
import JobCard from '../components/JobCard'

test('shows title, description and buttons', () => {
  render(<JobCard title="عنوان" description="وصف" budget="50 - 100 SYP" />)
  expect(screen.getByText('عنوان')).toBeInTheDocument()
  expect(screen.getByText('وصف')).toBeInTheDocument()
  expect(screen.getByText(/50 - 100 SYP/)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'عرض التفاصيل' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'قدّم عرضك' })).toBeInTheDocument()
})