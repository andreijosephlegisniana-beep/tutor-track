const firebaseConfig = {
  apiKey: "AIzaSyxxxxxxxxxxxxxxxxxxxxxxxx",
  authDomain: "tutortrack-xxxxx.firebaseapp.com",
  projectId: "tutortrack-xxxxx",
  storageBucket: "tutortrack-xxxxx.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:xxxxxxxxx"
};

const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();