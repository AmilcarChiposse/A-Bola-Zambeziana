export type MatchStatus = 'Finalizado' | 'Ao Vivo' | 'Por Realizar';
export type MatchState = 'Ativo' | 'Cancelado' | 'Por Definir';

export interface TeamLineup {
  gk?: string;
  def?: string;
  mid?: string;
  fwd?: string;
  subs?: string;
}

export interface Lineup {
  gk?: string;
  def?: string;
  mid?: string;
  fwd?: string;
  subs?: string;
  homeLineup?: TeamLineup;
  awayLineup?: TeamLineup;
}

export interface MatchDetails {
  timePlayed?: string;
  possession?: string;
  homePossession?: string;
  awayPossession?: string;
  shots?: string;
  shotsOnTarget?: string;
  corners?: string;
  fouls?: string;
  cards?: string;
  homeYellowCards?: string;
  homeRedCards?: string;
  awayYellowCards?: string;
  awayRedCards?: string;
  homeScorers?: string;
  awayScorers?: string;
  notes?: string;
}

export interface Match {
  id?: string;
  home: string;
  away: string;
  score: string;
  leagueKey: string;
  leagueName: string;
  status: MatchStatus;
  matchState: MatchState;
  live?: boolean;
  matchDate?: string;
  matchTime?: string;
  referee?: string;
  matchJornada?: string;
  group?: string;
  lineup?: Lineup;
  matchDetails?: MatchDetails;
  createdAt?: string;
  updatedAt?: string;
}

export interface NewsArticle {
  id?: string;
  title: string;
  desc: string;
  content?: string;
  img?: string;
  featured?: boolean;
  createdAt?: string;
  authorUid?: string;
}

export interface Advertisement {
  id?: string;
  title: string;
  desc: string;
  imageUrl?: string;
  linkText?: string;
  url?: string;
  stars?: number;
  createdAt?: string;
}

export interface CommentReply {
  id?: string;
  text: string;
  author?: string;
  likes?: number;
  createdAt?: string;
}

export interface CommentItem {
  id?: string;
  name: string;
  text: string;
  userId?: string;
  likes?: number;
  replies?: CommentReply[];
  createdAt?: string;
}

export interface Subscriber {
  id?: string;
  email: string;
  createdAt?: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  role: 'admin' | 'user';
  createdAt?: string;
}

export interface StandingRow {
  team: string;
  p: number;
  w: number;
  d: number;
  l: number;
  gf: number;
  ga: number;
  gd: number;
  pts: number;
}

export interface LeagueInfo {
  key: string;
  name: string;
}
