
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
  import { getDatabase,
  ref,
  child,
  get,
  push,
  set,
  onValue,
  serverTimestamp
  
  } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-database.js";


  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyAN85j_UagQo-T67zfndc41VNAiNyyRUWQ",
    authDomain: "yassine-7ba85.firebaseapp.com",
    projectId: "yassine-7ba85",
    storageBucket: "yassine-7ba85.firebasestorage.app",
    messagingSenderId: "186471045708",
    appId: "1:186471045708:web:b5985bbb06f95048f272e9",
    measurementId: "G-YX141V3PRJ"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  const database = getDatabase();
  const messages = ref(database, "/messages")

  onValue(
    messages,
    (snapshot) => {


        let ul = document.getElementById("messages");
        ul.replaceChildren();
        snapshot.forEach((childSnapshot) => {
            const childKey = childSnapshot.key;
            const childData = childSnapshot.val();

            console.log(childKey);
            console.log(childData.name);

            let li = document.createElement("li");

            let text = document.createTextNode(
                childData.message + "~" + childData.name

            );

            li.appendChild(text);
            ul.appendChild(li);


        });

    }
  );

const add = document.getElementById("add");

add.addEventListener("click", function(){
    let name = document.getElementById("name");
    let message = document.getElementById("message");




    let newMessage = push(messages);


    set(
        newMessage,
        {
            name : name.value,
            message : message.value,
            date : serverTimestamp()
        }
    );

});

  
