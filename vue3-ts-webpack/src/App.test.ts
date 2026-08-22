import { fireEvent, render, screen } from '@testing-library/vue'
import App from './App.vue'

describe('App', () => {
  it('increments the counter', async () => {
    render(App)

    await fireEvent.click(screen.getByRole('button', { name: 'count is 0' }))

    expect(screen.getByRole('button', { name: 'count is 1' })).toBeInTheDocument()
  })
})
