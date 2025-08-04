
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBbtR7dzMe7GSKt61ZQVxxAA9su3QJfm3w",
  authDomain: "cometapp-1407a.firebaseapp.com",
  projectId: "cometapp-1407a",
  storageBucket: "cometapp-1407a.appspot.com",
  messagingSenderId: "574596042329",
  appId: "1:574596042329:web:7c35ee64ddacb88bbe2b48",
  measurementId: "G-VDM229WDWK"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
