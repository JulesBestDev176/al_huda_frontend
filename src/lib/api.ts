import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// ─── Types ─────────────────────────────────────────────────────────────────

export type AuthenticityGrade = 'sahih' | 'sahih_hasan' | 'hasan' | 'daif' | 'mawdu' | 'unknown';

export interface HadithAuthenticity {
  grade: AuthenticityGrade;
  gradeArabic?: string;
  gradeFrench?: string;
  score: number;
  scholar?: string;
}

export interface Hadith {
  _id: string;
  number: number;
  numberInCollection: string;
  textFrench: string;
  textArabic: string;
  narrator: string;
  isnad?: string;
  commentary?: string;
  scholarRef?: string;
  scholarCommentaries?: Array<{ scholar: string; work: string; text: string }>;
  collection: string;
  collectionLabel: string;
  bookName: string;
  authenticity: HadithAuthenticity;
  topics: string[];
  reference: string;
  sourceUrl: string;
  views: number;
}

export interface SearchResultItem {
  hadith: Hadith;
  score: number;
  scoreVector: number;
  scoreText: number;
  scoreAuthenticity: number;
  matchType: 'vector' | 'text' | 'hybrid';
}

export interface SearchResponse {
  results: SearchResultItem[];
  total: number;
  query: string;
  took: number;
  summary?: {
    text: string;
    keyPoints: string[];
    references: Array<{
      id: string;
      collection: string;
      reference: string;
      grade: string;
    }>;
    generatedBy: 'local-extractive';
  };
}

export interface Collection {
  _id: string;
  label: string;
  total: number;
  sahihCount: number;
}

export interface NarratorProfile {
  name: string;
  aliases: string[];
  role: string;
  biography: string;
  bibliography: string[];
  corpus: {
    totalHadiths: number;
    collections: Array<{ _id: string; label: string; count: number }>;
    books: Array<{ _id: string; collection: string; count: number }>;
    grades: Array<{ _id: string; count: number }>;
    hadiths: Hadith[];
  };
  sources: string[];
}

// ─── Fonctions API ──────────────────────────────────────────────────────────

export async function searchHadiths(params: {
  q: string;
  grade?: string;
  collection?: string;
  narrator?: string;
  limit?: number;
  offset?: number;
}): Promise<SearchResponse> {
  const { data } = await api.get<SearchResponse>('/search', { params });
  return data;
}

export async function getSuggestions(q: string): Promise<string[]> {
  if (q.length < 2) return [];
  const { data } = await api.get<string[]>('/search/suggest', { params: { q, limit: 5 } });
  return data;
}

export async function getHadith(id: string): Promise<Hadith> {
  const { data } = await api.get<Hadith>(`/hadiths/${id}`);
  return data;
}

export async function getRandomHadith(): Promise<Hadith> {
  const { data } = await api.get<Hadith>('/hadiths/random');
  return data;
}

export async function getCollections(): Promise<Collection[]> {
  const { data } = await api.get<Collection[]>('/hadiths/collections');
  return data;
}

export async function getHadithsByCollection(
  collection: string,
  params: { limit?: number; offset?: number; grade?: string } = {}
): Promise<{ data: Hadith[]; total: number }> {
  const { data } = await api.get(`/hadiths/collections/${collection}`, { params });
  return data;
}

export async function getTopics(): Promise<string[]> {
  const { data } = await api.get<string[]>('/hadiths/topics');
  return data;
}

export async function getHadithsByTopic(
  topic: string,
  params: { limit?: number; offset?: number } = {}
): Promise<{ data: Hadith[]; total: number }> {
  const { data } = await api.get(`/hadiths/topics/${topic}`, { params });
  return data;
}

export async function getNarratorProfile(name: string): Promise<NarratorProfile> {
  const { data } = await api.get<NarratorProfile>(`/hadiths/narrators/${encodeURIComponent(name)}`);
  return data;
}

export async function getNarrators(params: { limit?: number; offset?: number } = {}): Promise<{ data: Array<{ _id: string; count: number }>; total: number }> {
  const { data } = await api.get('/hadiths/narrators', { params });
  return data;
}

export async function getRecentHadiths(limit = 20): Promise<Hadith[]> {
  const { data } = await api.get<Hadith[]>('/hadiths/recent', { params: { limit } });
  return data;
}

export async function getHadithsByGrade(
  grade: string,
  params: { limit?: number; offset?: number } = {}
): Promise<{ data: Hadith[]; total: number }> {
  const { data } = await api.get(`/hadiths/grade/${grade}`, { params });
  return data;
}

// ─── Scholars ────────────────────────────────────────────────────────────────

export interface ScholarBook {
  title: string;
  titleArabic?: string;
  description?: string;
  coverUrl?: string;
  publishYear?: number;
  publisher?: string;
  sourceUrl?: string;
  topics?: string[];
}

export interface Scholar {
  _id: string;
  slug: string;
  name: string;
  nameArabic?: string;
  born?: string;
  died?: string;
  era?: string;
  origin?: string;
  school?: string;
  biography: string;
  photoUrl?: string;
  books: ScholarBook[];
  specialties: string[];
  views: number;
}

export async function getScholars(): Promise<Scholar[]> {
  const { data } = await api.get<Scholar[]>('/scholars');
  return data;
}

export async function getScholar(slug: string): Promise<Scholar> {
  const { data } = await api.get<Scholar>(`/scholars/${slug}`);
  return data;
}

export async function getAllBooks(): Promise<Array<{ scholar: string; scholarSlug: string; book: ScholarBook }>> {
  const { data } = await api.get('/scholars/books');
  return data;
}

// ─── Forum ────────────────────────────────────────────────────────────────────

export interface ForumQuestion {
  _id: string;
  title: string;
  body: string;
  authorName: string;
  status: 'pending' | 'approved' | 'rejected';
  topics: string[];
  answersCount: number;
  createdAt: string;
}

export interface ForumAnswer {
  _id: string;
  questionId: string;
  body: string;
  authorName: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface SimilarQuestion {
  _id: string;
  title: string;
  score: number;
}

export async function getForumQuestions(params: {
  limit?: number;
  offset?: number;
  topic?: string;
} = {}): Promise<{ data: ForumQuestion[]; total: number }> {
  const { data } = await api.get('/forum/questions', { params });
  return data;
}

export async function getForumQuestion(id: string): Promise<{
  question: ForumQuestion;
  answers: ForumAnswer[];
}> {
  const { data } = await api.get(`/forum/questions/${id}`);
  return data;
}

export async function createForumQuestion(payload: {
  title: string;
  body: string;
  authorEmail: string;
  authorName?: string;
}): Promise<{
  duplicate: boolean;
  similar?: SimilarQuestion[];
  question?: { _id: string; title: string; status: string; approved: boolean; reason: string };
}> {
  const { data } = await api.post('/forum/questions', payload);
  return data;
}

export async function createForumAnswer(payload: {
  questionId: string;
  body: string;
  authorEmail: string;
  authorName?: string;
}): Promise<{
  _id: string;
  status: string;
  approved: boolean;
  reason: string;
  flags: string[];
}> {
  const { data } = await api.post('/forum/answers', payload);
  return data;
}
