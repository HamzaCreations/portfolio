// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";
  import { getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
  import { getFirestore,addDoc,collection,getDocs } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDZSkmLO9Ao0vxPTAA8DfSCPWrLWeJPOjY",
  authDomain: "myportfolio-6a310.firebaseapp.com",
  databaseURL: "https://myportfolio-6a310-default-rtdb.firebaseio.com",
  projectId: "myportfolio-6a310",
  storageBucket: "myportfolio-6a310.firebasestorage.app",
  messagingSenderId: "437927867422",
  appId: "1:437927867422:web:e882e4e83ecf85d79caa0f"
};


  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const auth = getAuth(app);
  // console.log(auth);
  const db = getFirestore(app);
  console.log(db);
  


  let btn = document.querySelector('.btn');

btn.addEventListener('click', addData)

 async function addData(e) {
    e.preventDefault();

        let nameValue = document.querySelector("#name").value.trim();
        let emailValue = document.querySelector("#email").value.trim();
        let purposeValue = document.querySelector("#textarea").value.trim();

    try {
      const docRef = await addDoc(collection(db, "contact"), {
        FullName: nameValue,
        Email: emailValue,
        Message: purposeValue
      });
      alert("✅Form submited succesfully")
      document.querySelector(".form").reset();
      console.log("Document written with ID: ", docRef.id);
    } catch (e) {
      console.error("Error adding document: ", e);
    }
  }