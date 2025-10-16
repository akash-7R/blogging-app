// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { GoogleAuthProvider, getAuth, signInWithPopup } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD2sLtgK7aYIwnw41KFUQGwLtmoHp0DMHU",
  authDomain: "mern-blogging-website-9a2ba.firebaseapp.com",
  projectId: "mern-blogging-website-9a2ba",
  storageBucket: "mern-blogging-website-9a2ba.appspot.com",
  messagingSenderId: "988270211367",
  appId: "1:988270211367:web:7763c358c1a86161947902",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// google auth

const provider = new GoogleAuthProvider();

const auth = getAuth();

export const authWithGoogle = async () => {
  let user = null;

  await signInWithPopup(auth, provider)
    .then((result) => {
      user = result.user;
    })
    .catch((err) => {
      console.log(err);
    });
  return user;
};
