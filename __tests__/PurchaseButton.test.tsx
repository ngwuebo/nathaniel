import React from 'react'
import { render, screen } from '@testing-library/react'
import PurchaseButton from '../components/PurchaseButton'

test('renders purchase button with price', () => {
  render(<PurchaseButton amount={99} />)
  expect(screen.getByRole('button')).toHaveTextContent('$99')
})
