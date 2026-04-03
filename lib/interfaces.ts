
export interface Placeholder { _: any }

export interface ApiResponse {
  accounts: AccountInfo[],
  overview_today: StatCard[],
}

export interface AccountInfo {
  platform: string,
  username: string,
  stat:     string,
  data:     number,
  diff_cnt: number,
}

export interface StatCard {
  platform: string,
  stat:     string,
  data:     number,
  diff_pct: number,
}
