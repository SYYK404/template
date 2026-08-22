import { fireEvent, render, screen } from '@testing-library/react'
import Counter from './counter'

describe('Counter', () => {
  it('increments the count', () => {
    render(<Counter />)

    fireEvent.click(screen.getByRole('button', { name: 'Count is 0' }))

    expect(screen.getByRole('button', { name: 'Count is 1' })).toBeInTheDocument()
  })
})
