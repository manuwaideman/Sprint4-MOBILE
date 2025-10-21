import {
  addDoc,
  collection,
  Timestamp,
  onSnapshot,
  query,
  orderBy,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebase";

export type Investment = {
  titulo: string;
  valor: number;
  categoria: string; // "Renda Fixa", "Ações", "FII"...
  data: string;      // "YYYY-MM-DD" (opcional)
};

export type InvestmentWithId = Investment & { id: string };

const COLL = "investimentos";

// CREATE
export async function addInvestment(payload: Investment) {
  const ts =
    payload.data && /^\d{4}-\d{2}-\d{2}$/.test(payload.data)
      ? Timestamp.fromDate(new Date(`${payload.data}T00:00:00`))
      : Timestamp.now();

  await addDoc(collection(db, COLL), {
    ...payload,
    createdAt: Timestamp.now(),
    dataTs: ts,
  });
}

// UPDATE
export async function updateInvestment(id: string, payload: Partial<Investment>) {
  await updateDoc(doc(db, COLL, id), {
    ...payload,
    updatedAt: Timestamp.now(),
  });
}

// DELETE
export async function deleteInvestment(id: string) {
  await deleteDoc(doc(db, COLL, id));
}

// READ (realtime)
export function listenInvestments(
  cb: (items: InvestmentWithId[]) => void,
  onError?: (e: any) => void
) {
  const q = query(collection(db, COLL), orderBy("createdAt", "desc"));
  const unsub = onSnapshot(
    q,
    (snap) => {
      const out: InvestmentWithId[] = [];
      snap.forEach((d) => {
        const data = d.data() as any;
        out.push({
          id: d.id,
          titulo: data.titulo ?? "",
          valor: Number(data.valor ?? 0),
          categoria: data.categoria ?? "",
          data: data.data ?? "",
        });
      });
      cb(out);
    },
    (err) => onError?.(err)
  );
  return unsub;
}