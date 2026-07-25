# Real-Time Trading Terminal

Production-style trading terminal demo built with modern frontend architecture.

## Goal

Showcase a high-signal trading UI with real-time market data, order management, portfolio state, and responsive terminal workflows.

## Core Features

- Trading chart powered by TradingView Lightweight Charts
- WebSocket-based live price updates
- Order book with bid/ask depth
- Market and limit order flow
- Open positions and realized/unrealized P/L
- Portfolio balance and asset allocation
- Dark/light theme
- Mobile responsive layout
- Demo authentication

## Tech Stack

- Next.js App Router
- TypeScript
- Zustand
- TanStack Query
- WebSocket
- TradingView Lightweight Charts
- Playwright
- Docker

## Implemented Architecture

```text
src/
  app/
  components/
    chart/
    order-book/
    order-ticket/
    portfolio/
  features/
    auth/
    market-data/
    orders/
    positions/
  lib/
    api/
    websocket/
    formatting/
  stores/
  tests/
```

## Portfolio Notes

This repository is designed to demonstrate real-time UI engineering, complex state management, and product thinking for trading or fintech teams.
