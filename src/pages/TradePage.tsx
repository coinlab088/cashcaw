import { useMemo, useState } from 'react'
import { usePrototype } from '../context/PrototypeContext'
import { marketPairs } from '../data/mock'
import { generateOrderBook } from '../data/trade'
import { AppLayout } from '../components/AppLayout'
import { Annotatable } from '../components/inspect/Annotatable'
import { OrderBook } from '../components/trade/OrderBook'
import { OrderForm } from '../components/trade/OrderForm'
import { ContractFuturesOrderBook } from '../components/trade/ContractFuturesOrderBook'
import { ContractOrderForm } from '../components/trade/ContractOrderForm'
import { ContractPairBar } from '../components/trade/ContractPairBar'
import { ContractPositionsPanel } from '../components/trade/ContractPositionsPanel'
import { TradeBottomPanel } from '../components/trade/TradeBottomPanel'
import { TradePairBar } from '../components/trade/TradePairBar'

export function TradePage() {
  const {
    user,
    openAuth,
    selectedPairId,
    spotBalances,
    orders,
    submitOrder,
    cancelOrder,
    openTradeSheet,
    openOrderHistory,
    openKline,
    tradeMode,
    setTradeMode,
  } = usePrototype()

  const [selectedPrice, setSelectedPrice] = useState<number | null>(null)

  const pair = useMemo(
    () => marketPairs.find((p) => p.id === selectedPairId) ?? marketPairs[0],
    [selectedPairId],
  )

  const { asks, bids } = useMemo(
    () => generateOrderBook(pair.price),
    [pair.price],
  )

  return (
    <AppLayout>
      <div className="flex gap-5 border-b border-border-subtle px-4 pt-2">
        {(
          [
            { id: 'spot' as const, label: '现货' },
            { id: 'contract' as const, label: '合约' },
          ] as const
        ).map((tab) => {
          const active = tradeMode === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTradeMode(tab.id)}
              className={`pb-2 text-body-sm ${
                active
                  ? 'font-bold text-primary'
                  : 'font-medium text-secondary'
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {tradeMode === 'spot' ? (
        <>
          <TradePairBar
            pair={pair}
            onSelectPair={() => openTradeSheet('pair-picker')}
            onOpenKline={() => openKline(pair.id)}
          />
          <div className="flex items-start gap-2 px-3 pb-2">
            <Annotatable id="trade-order-form">
              <OrderForm
                pair={pair}
                balances={spotBalances}
                isLoggedIn={user.isLoggedIn}
                onLogin={openAuth}
                selectedPrice={selectedPrice}
                onSubmit={({ side, type, price, amount, total, fee }) =>
                  submitOrder({
                    pairId: pair.id,
                    base: pair.base,
                    quote: pair.quote,
                    side,
                    type,
                    price,
                    amount,
                    total,
                    fee,
                  })
                }
              />
            </Annotatable>
            <OrderBook
              pair={pair}
              asks={asks}
              bids={bids}
              onPriceSelect={setSelectedPrice}
            />
          </div>
          <TradeBottomPanel
            orders={orders}
            balances={spotBalances}
            pairBase={pair.base}
            pairQuote={pair.quote}
            onCancel={cancelOrder}
            onOpenOrderHistory={openOrderHistory}
            isLoggedIn={user.isLoggedIn}
          />
        </>
      ) : (
        <>
          <ContractPairBar
            pair={pair}
            onSelectPair={() => openTradeSheet('pair-picker')}
            onOpenKline={() => openKline(pair.id)}
          />
          <div className="flex items-start gap-2 px-3 pb-1">
            <ContractOrderForm
              pair={pair}
              isLoggedIn={user.isLoggedIn}
              onLogin={openAuth}
            />
            <ContractFuturesOrderBook pair={pair} asks={asks} bids={bids} />
          </div>
          <ContractPositionsPanel />
        </>
      )}
    </AppLayout>
  )
}
