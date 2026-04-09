import React from 'react'

const ITEMS = [
  'Credit Cards',
  'Personal Loans',
  'Remittances',
  'Savings Accounts',
  'Auto Loans',
  'UAE',
  'AED 4,080 Saved',
  '200+ Products',
  '3 Minutes',
  "Don't Guess. Know."
]

function TickerUnit({ hidden = false }) {
  return (
    <span className="ticker__unit" aria-hidden={hidden || undefined}>
      {ITEMS.map((item, i) => (
        <React.Fragment key={i}>
          {item}
          {i < ITEMS.length - 1 ? (
            <span className="ticker__dot">·</span>
          ) : (
            <span className="ticker__dot" style={{ marginRight: '64px' }}>·</span>
          )}
        </React.Fragment>
      ))}
    </span>
  )
}

export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true" role="presentation">
      <div className="ticker__track">
        <TickerUnit />
        <TickerUnit hidden />
      </div>
    </div>
  )
}
