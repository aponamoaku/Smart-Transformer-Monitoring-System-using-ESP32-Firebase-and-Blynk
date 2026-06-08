import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";

import {
    getDatabase,
    ref,
    onValue
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-database.js";

const firebaseConfig = {

    apiKey: "AIzaSyDjGT_1tz9nLmXDaQmuE5GQ9Bwr-izhE5M",

    authDomain: "smart-transformer-monito-6f3e5.firebaseapp.com",

    databaseURL: "https://smart-transformer-monito-6f3e5-default-rtdb.asia-southeast1.firebasedatabase.app",

    projectId: "smart-transformer-monito-6f3e5",

    storageBucket: "smart-transformer-monito-6f3e5.firebasestorage.app",

    messagingSenderId: "566134475187",

    appId: "1:566134475187:web:d828fdd8ff52dc4063a3c6"

};

const app = initializeApp(firebaseConfig);

const database = getDatabase(app);

const alarmRef = ref(database, "alarm");

onValue(alarmRef, (snapshot) => {

    const tbody =
    document.querySelector("#alarmTable tbody");

    tbody.innerHTML = "";

    const data = snapshot.val();

    let no = 1;

    if(data){

        for(let key in data){

            tbody.innerHTML += `

            <tr>

                <td>${no}</td>

                <td>${data[key].temperature} °C</td>

                <td>${data[key].status}</td>

                <td>${data[key].time}</td>

            </tr>

            `;

            no++;

        }

    }

});