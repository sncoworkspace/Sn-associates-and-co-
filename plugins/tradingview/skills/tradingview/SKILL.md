---
name: tradingview
description: Use when helping with TradingView workflows such as Pine Script indicators or strategies, chart review checklists, alert design, watchlist planning, or translating trading ideas into TradingView-ready rules.
---

# TradingView

Use this skill when the user wants help with TradingView charting, Pine Script, alerts, layouts, screeners, or watchlists.

## Workflow

1. Clarify the market, timeframe, and whether the user wants discretionary chart analysis, a Pine Script indicator, a strategy, alerts, or a watchlist workflow.
2. For Pine Script, prefer Pine Script v5 unless the user requests another version.
3. Ask for exact entry, exit, risk, and alert conditions when they are not discoverable from the prompt.
4. Keep generated scripts readable, with grouped inputs and short comments only where logic is not obvious.
5. For strategies, call out assumptions about repainting, session filters, slippage, commission, and position sizing.
6. For chart analysis, separate observed chart structure from trade ideas and avoid presenting analysis as financial advice.

## Pine Script Standards

- Use `indicator()` for overlays and signals, and `strategy()` only when the user asks for backtesting or automated entries.
- Expose user-tunable values with `input.*`.
- Avoid future-looking logic, including negative offsets, lookahead-enabled security calls, or signals based on unconfirmed future bars.
- Prefer `barstate.isconfirmed` for close-confirmed signals when alerts should avoid intrabar repainting.
- Include `alertcondition()` when the user asks for alerts.
- Use `request.security()` carefully and document timeframe assumptions.

## TradingView Boundaries

- TradingView public chart pages and scripts may change. Verify current UI paths or Pine Script reference details from official TradingView sources when precision matters.
- Do not claim a script is profitable. Suggest backtesting and paper trading before live use.
- When the task touches financial decisions, keep the response educational and risk-aware.
