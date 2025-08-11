import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import JobCard from '@/components/JobCard'

test('shows job title and description', () => {
  render(
    <BrowserRouter>
      <JobCard job={{ id: '1', title: 'عمل', description: 'وصف' }} />
    </BrowserRouter>
  )
  expect(screen.getByText('عمل')).toBeInTheDocument()
  expect(screen.getByText('وصف')).toBeInTheDocument()
})