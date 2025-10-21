import { db } from "./firebase";
import { collection, getCountFromServer } from "firebase/firestore";

export async function pingFirestore() {
  try {
    // leitura leve
    const coll = collection(db, "investimentos");
    await getCountFromServer(coll);
  } catch (e) {
    console.log("pingFirestore error:", e);
  }
}
