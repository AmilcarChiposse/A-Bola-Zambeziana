import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  getDocs,
  setDoc,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './firebase';
import { Match, NewsArticle, Advertisement, CommentItem, Subscriber } from '../types';

export const MATCHES_COL = 'matches';
export const NEWS_COL = 'news';
export const ADS_COL = 'ads';
export const COMMENTS_COL = 'comments';
export const SUBSCRIBERS_COL = 'subscribers';

// --- SEED INITIAL DATA IF EMPTY ---
export async function seedInitialFirebaseData() {
  try {
    const matchesSnap = await getDocs(collection(db, MATCHES_COL));
    if (matchesSnap.empty) {
      console.log('Seeding initial matches into Firebase Firestore...');
      const initialMatches: Omit<Match, 'id'>[] = [
        {
          home: 'Ferroviário de Quelimane',
          away: 'Matchedje de Mocuba',
          score: '2 - 1',
          leagueKey: 'provincial-a',
          leagueName: 'Campeonato Provincial da Zambézia - Série A',
          status: 'Finalizado',
          matchState: 'Ativo',
          matchDate: '2026-07-26',
          matchTime: '15:00',
          referee: 'João Sitoe',
          matchJornada: 'Jornada 1',
          group: 'Grupo A',
          lineup: {
            gk: 'Alberto Cossa',
            def: 'Sérgio, Mussa, Tomás, Paulino',
            mid: 'Bento, Chico, Manuel',
            fwd: 'Eusébio Jr., Rafique, Mário'
          },
          matchDetails: {
            timePlayed: "90'",
            possession: '55% / 45%',
            shots: '12 / 8',
            shotsOnTarget: '6 / 3',
            corners: '5 / 4',
            fouls: '11 / 14',
            cards: '2 Amarelos / 1 Amarelo',
            notes: 'Golo da vitória aos 88 minutos por Rafique.'
          },
          createdAt: new Date().toISOString()
        },
        {
          home: 'Desportivo do Gurué',
          away: 'Liga Desportiva de Milange',
          score: '1 - 0',
          leagueKey: 'provincial-a',
          leagueName: 'Campeonato Provincial da Zambézia - Série A',
          status: 'Ao Vivo',
          matchState: 'Ativo',
          live: true,
          matchDate: '2026-07-28',
          matchTime: '15:30',
          referee: 'Carlos Macuácua',
          matchJornada: 'Jornada 1',
          group: 'Grupo A',
          lineup: {
            gk: 'Américo Vane',
            def: 'Inácio, Salomão, Hélder, Vasco',
            mid: 'Taimo, Zeferino, Celso',
            fwd: 'Rui, Nelson'
          },
          matchDetails: {
            timePlayed: "62'",
            possession: '50% / 50%',
            shots: '7 / 5',
            shotsOnTarget: '4 / 2',
            corners: '3 / 2',
            fouls: '8 / 9'
          },
          createdAt: new Date().toISOString()
        },
        {
          home: '1º de Maio de Quelimane',
          away: 'Sporting de Mocuba',
          score: '0 - 0',
          leagueKey: 'provincial-b',
          leagueName: 'Campeonato Provincial da Zambézia - Série B',
          status: 'Por Realizar',
          matchState: 'Ativo',
          matchDate: '2026-07-30',
          matchTime: '16:00',
          referee: 'Aníbal Fernando',
          matchJornada: 'Jornada 1',
          group: 'Grupo B',
          createdAt: new Date().toISOString()
        },
        {
          home: 'Estrela Vermelha de Maganja',
          away: 'Textáfrica de Nicoadala',
          score: '3 - 2',
          leagueKey: 'provincial-b',
          leagueName: 'Campeonato Provincial da Zambézia - Série B',
          status: 'Finalizado',
          matchState: 'Ativo',
          matchDate: '2026-07-25',
          matchTime: '15:00',
          referee: 'Mário Langa',
          matchJornada: 'Jornada 1',
          group: 'Grupo B',
          createdAt: new Date().toISOString()
        },
        {
          home: 'Atlético do Namacurra',
          away: 'União Desportiva do Alto Molócuè',
          score: '1 - 1',
          leagueKey: 'taca-cidade',
          leagueName: 'Taça da Cidade de Quelimane',
          status: 'Finalizado',
          matchState: 'Ativo',
          matchDate: '2026-07-24',
          matchTime: '14:30',
          referee: 'Jaime Nhamussua',
          matchJornada: 'Oitavos de Final',
          group: 'Fase Eliminatória',
          createdAt: new Date().toISOString()
        }
      ];

      for (const m of initialMatches) {
        await addDoc(collection(db, MATCHES_COL), m);
      }
    }

    const newsSnap = await getDocs(collection(db, NEWS_COL));
    if (newsSnap.empty) {
      console.log('Seeding initial news into Firebase Firestore...');
      const initialNews: Omit<NewsArticle, 'id'>[] = [
        {
          title: 'Ferroviário de Quelimane arranca vitória épica na Série A',
          desc: 'Com golo no último minuto, os "locomotivas" garantiram os três pontos no arranque da prova provincial.',
          content: 'Numa partida muito disputada no Estádio Municipal de Quelimane, o Ferroviário venceu o Matchedje de Mocuba por 2-1. O jogo esteve emotivo do início ao fim, com ambas as equipas a demonstrarem bom nível técnico e tático.',
          img: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80',
          featured: true,
          createdAt: new Date().toISOString()
        },
        {
          title: 'Arrancou o Campeonato de Futebol Feminino na Zambézia',
          desc: 'Seis equipas disputam o troféu provincial com partidas agendadas para Quelimane e Mocuba.',
          content: 'O futebol feminino continua a crescer na província da Zambézia. A primeira jornada trouxe excelentes golos e um público bastante entusiasta nos bancadas.',
          img: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=600&q=80',
          featured: false,
          createdAt: new Date().toISOString()
        }
      ];

      for (const n of initialNews) {
        await addDoc(collection(db, NEWS_COL), n);
      }
    }

    const adsSnap = await getDocs(collection(db, ADS_COL));
    if (adsSnap.empty) {
      console.log('Seeding initial ads into Firebase Firestore...');
      const initialAds: Omit<Advertisement, 'id'>[] = [
        {
          title: 'Banco Comercial de Moçambique',
          desc: 'Patrocinador oficial do futebol e desporto jovem na Zambézia.',
          imageUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80',
          linkText: 'Saber Mais',
          url: 'https://example.com/banco',
          stars: 5,
          createdAt: new Date().toISOString()
        },
        {
          title: 'Telecomunicações Zambézia Net',
          desc: 'A melhor internet de fibra para acompanhar todos os jogos ao vivo.',
          imageUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
          linkText: 'Aderir Já',
          url: 'https://example.com/net',
          stars: 4,
          createdAt: new Date().toISOString()
        }
      ];

      for (const a of initialAds) {
        await addDoc(collection(db, ADS_COL), a);
      }
    }

    const commentsSnap = await getDocs(collection(db, COMMENTS_COL));
    if (commentsSnap.empty) {
      console.log('Seeding initial comments into Firebase Firestore...');
      const initialComments: Omit<CommentItem, 'id'>[] = [
        {
          name: 'Januário Manganhela',
          text: 'Grande partida do Ferroviário de Quelimane! O campeonato provincial este ano vai ser fortíssimo!',
          likes: 4,
          replies: [
            { text: 'Concordo plenamente! O Matchedje também jogou muito bem.', author: 'Sérgio Nhampossa', likes: 2 }
          ],
          createdAt: new Date().toISOString()
        }
      ];

      for (const c of initialComments) {
        await addDoc(collection(db, COMMENTS_COL), c);
      }
    }
  } catch (error) {
    console.error('Error seeding Firebase data:', error);
  }
}

// --- REALTIME SUBSCRIBERS ---

export function subscribeMatches(callback: (matches: Match[]) => void) {
  const q = query(collection(db, MATCHES_COL));
  return onSnapshot(q, (snapshot) => {
    const list: Match[] = [];
    snapshot.forEach((doc) => {
      list.push({ id: doc.id, ...doc.data() } as Match);
    });
    callback(list);
  }, (err) => console.error("Matches snapshot error:", err));
}

export function subscribeNews(callback: (news: NewsArticle[]) => void) {
  const q = query(collection(db, NEWS_COL));
  return onSnapshot(q, (snapshot) => {
    const list: NewsArticle[] = [];
    snapshot.forEach((doc) => {
      list.push({ id: doc.id, ...doc.data() } as NewsArticle);
    });
    callback(list);
  }, (err) => console.error("News snapshot error:", err));
}

export function subscribeAds(callback: (ads: Advertisement[]) => void) {
  const q = query(collection(db, ADS_COL));
  return onSnapshot(q, (snapshot) => {
    const list: Advertisement[] = [];
    snapshot.forEach((doc) => {
      list.push({ id: doc.id, ...doc.data() } as Advertisement);
    });
    callback(list);
  }, (err) => console.error("Ads snapshot error:", err));
}

export function subscribeComments(callback: (comments: CommentItem[]) => void) {
  const q = query(collection(db, COMMENTS_COL));
  return onSnapshot(q, (snapshot) => {
    const list: CommentItem[] = [];
    snapshot.forEach((doc) => {
      list.push({ id: doc.id, ...doc.data() } as CommentItem);
    });
    // Sort descending by creation date
    list.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
    callback(list);
  }, (err) => console.error("Comments snapshot error:", err));
}

export function subscribeSubscribers(callback: (subscribers: Subscriber[]) => void) {
  const q = query(collection(db, SUBSCRIBERS_COL));
  return onSnapshot(q, (snapshot) => {
    const list: Subscriber[] = [];
    snapshot.forEach((doc) => {
      list.push({ id: doc.id, ...doc.data() } as Subscriber);
    });
    callback(list);
  }, (err) => console.error("Subscribers snapshot error:", err));
}

// --- CRUD MATCHES ---
export async function addMatch(match: Omit<Match, 'id'>) {
  return await addDoc(collection(db, MATCHES_COL), {
    ...match,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
}

export async function updateMatch(id: string, match: Partial<Match>) {
  const matchRef = doc(db, MATCHES_COL, id);
  return await updateDoc(matchRef, {
    ...match,
    updatedAt: new Date().toISOString()
  });
}

export async function deleteMatch(id: string) {
  return await deleteDoc(doc(db, MATCHES_COL, id));
}

// --- CRUD NEWS ---
export async function addNews(newsItem: Omit<NewsArticle, 'id'>) {
  return await addDoc(collection(db, NEWS_COL), {
    ...newsItem,
    createdAt: new Date().toISOString()
  });
}

export async function updateNews(id: string, newsItem: Partial<NewsArticle>) {
  return await updateDoc(doc(db, NEWS_COL, id), newsItem);
}

export async function deleteNews(id: string) {
  return await deleteDoc(doc(db, NEWS_COL, id));
}

// --- CRUD ADS ---
export async function addAd(adItem: Omit<Advertisement, 'id'>) {
  return await addDoc(collection(db, ADS_COL), {
    ...adItem,
    createdAt: new Date().toISOString()
  });
}

export async function updateAd(id: string, adItem: Partial<Advertisement>) {
  return await updateDoc(doc(db, ADS_COL, id), adItem);
}

export async function deleteAd(id: string) {
  return await deleteDoc(doc(db, ADS_COL, id));
}

// --- COMMENTS & REPLIES ---
export async function addComment(comment: Omit<CommentItem, 'id'>) {
  return await addDoc(collection(db, COMMENTS_COL), {
    ...comment,
    likes: comment.likes || 0,
    replies: comment.replies || [],
    createdAt: new Date().toISOString()
  });
}

export async function updateComment(id: string, comment: Partial<CommentItem>) {
  return await updateDoc(doc(db, COMMENTS_COL, id), comment);
}

export async function deleteComment(id: string) {
  return await deleteDoc(doc(db, COMMENTS_COL, id));
}

// --- SUBSCRIBERS ---
export async function addSubscriber(email: string) {
  return await addDoc(collection(db, SUBSCRIBERS_COL), {
    email,
    createdAt: new Date().toISOString()
  });
}
