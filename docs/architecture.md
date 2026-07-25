# Architecture

The terminal should be built around feature boundaries:

- `market-data`: streaming prices, chart candles, ticker metadata
- `orders`: market/limit order ticket, validation, optimistic updates
- `positions`: open positions, P/L calculations, portfolio exposure
- `auth`: demo login, session state, protected routes

The WebSocket client should be isolated from React components so streaming logic can be tested independently.

