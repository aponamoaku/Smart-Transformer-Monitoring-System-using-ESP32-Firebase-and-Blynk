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

const dataRef = ref(database, "transformer");

onValue(dataRef, (snapshot) => {

    const data = snapshot.val();

    if(data){

        document.getElementById("runtime").innerHTML =
        data.runtime + " s";

        if(data.runtime > 150){

            document.getElementById("maintenanceStatus").innerHTML =
            "SERVICE REQUIRED";

            document.getElementById("health").innerHTML =
            "WARNING";

            document.getElementById("recommendation").innerHTML =
            "CHECK SYSTEM";

        }
        else{

            document.getElementById("maintenanceStatus").innerHTML =
            "OK";

            document.getElementById("health").innerHTML =
            "GOOD";

            document.getElementById("recommendation").innerHTML =
            "NO ACTION";

        }

    }

});