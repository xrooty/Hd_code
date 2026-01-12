import { initializeApp } from "firebase/app";
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyChFJQxvA3KVuwoNfswxSr5anoBwSesWgU",
    authDomain: "class-1-e2e82.firebaseapp.com",
    projectId: "class-1-e2e82",
    storageBucket: "class-1-e2e82.appspot.com",
    messagingSenderId: "321212002970",
    appId: "1:321212002970:web:59de6acd9eb808da212523",
    measurementId: "G-Y3VQ94L93W"
};

const app = initializeApp(firebaseConfig);
const storage = getStorage(app);

export { app, storage, ref, uploadBytesResumable, getDownloadURL }