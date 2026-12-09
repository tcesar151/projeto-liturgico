// Login opcional com Firebase (Google) — Fase 5.
//
// O projeto Firebase AINDA NÃO EXISTE. Nenhuma chave foi inventada:
// a configuração vem das variáveis de ambiente VITE_FIREBASE_*
// (ver `.env.example`). Sem elas, FIREBASE_CONFIGURED é false e o
// botão de login fica desabilitado com aviso honesto — o app continua
// funcionando 100% local/offline, como antes.
//
// Para ativar (pelo Tiago, na conta Google dele):
// 1. Criar o projeto em https://console.firebase.google.com
// 2. Authentication > Sign-in method > ativar Google
// 3. Firestore Database > criar banco (modo de produção) — usado só
//    para sincronizar "Já li hoje", favoritos e posição de leitura
//    (usuarios/{uid}/progresso/atual) e Produtividade & Oração
//    (usuarios/{uid}/produtividade/atual, Fase 5c). As regras a colar
//    no console estão no corpo da PR da Fase 5c: cada usuário só lê e
//    escreve os seus próprios documentos.
// 4. Project settings > Your apps > Web app > copiar a configuração
//    para as variáveis VITE_FIREBASE_* no deploy (Vercel) e rebuildar.
// A configuração do Firebase é pública por natureza (não é segredo),
// mas nunca vai parar no repositório: só via variável de ambiente.

import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

function readFirebaseConfig(): FirebaseConfig | null {
  const env = import.meta.env;
  const apiKey = env.VITE_FIREBASE_API_KEY as string | undefined;
  const authDomain = env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined;
  const projectId = env.VITE_FIREBASE_PROJECT_ID as string | undefined;
  const storageBucket = env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined;
  const messagingSenderId = env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined;
  const appId = env.VITE_FIREBASE_APP_ID as string | undefined;
  if (!apiKey || !authDomain || !projectId || !storageBucket || !messagingSenderId || !appId) {
    return null;
  }
  return { apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId };
}

export const FIREBASE_CONFIG: FirebaseConfig | null = readFirebaseConfig();

/** Verdadeiro só quando a configuração do Firebase foi fornecida. */
export const FIREBASE_CONFIGURED = FIREBASE_CONFIG !== null;

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

if (FIREBASE_CONFIG) {
  app = initializeApp(FIREBASE_CONFIG);
  auth = getAuth(app);
  db = getFirestore(app);
}

export function getFirebaseAuth(): Auth | null {
  return auth;
}

export function getFirebaseDb(): Firestore | null {
  return db;
}
