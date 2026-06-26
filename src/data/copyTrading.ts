export type CopyTradingSettlementPhase =
  | 'none'
  | 'in_position'
  | 'settling'

export interface CopyTradingUserState {
  /** 已授权带单 APP，合约由信号方控制 */
  authorized: boolean
  /** 是否已绑定带单信号方 */
  signalBound: boolean
  settlementPhase: CopyTradingSettlementPhase
}

export const defaultCopyTradingState: CopyTradingUserState = {
  authorized: false,
  signalBound: false,
  settlementPhase: 'none',
}

export const copyTradingCopy = {
  lockedTitle: '合约已由带单信号控制',
  lockedBody:
    '您已授权带单合约。合约资产不可手动交易，亦不在资产页展示实时余额。',
  bindBlockedTitle: '暂无法绑定带单',
  bindBlockedBody: '请先平仓全部合约，并解绑其他第三方交易授权后再试。',
  historyDelayHint: '合约记录将在 24–72 小时后同步，仅保留近 30 天。',
  settlementWithdrawHint: '结算期间仅可转入，全部平仓且结算完成后方可提现。',
} as const
