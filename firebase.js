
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

let chart;

const tempHistory = [];
const timeHistory = [];

const dataRef = ref(database, "transformer");

onValue(dataRef, (snapshot) => {

  const data = snapshot.val();

if(data){

    document.getElementById("temp").innerHTML =
    data.temperature + " °C";

    document.getElementById("status").innerHTML =
    data.status;

    document.getElementById("runtime").innerHTML =
    data.runtime + " s";

    tempHistory.push(data.temperature);

    const now = new Date();

    timeHistory.push(
        now.getHours() +
        ":" +
        now.getMinutes() +
        ":" +
        now.getSeconds()
    );

    if(tempHistory.length > 10){

        tempHistory.shift();
        timeHistory.shift();

    }

    if(!chart){

        const ctx =
        document.getElementById("tempChart");

        chart = new Chart(ctx, {

            type: "line",

            data: {

                labels: timeHistory,

                datasets: [{

                    label: "Temperature",

                    data: tempHistory,

                    borderWidth: 3

                }]

            },

            options: {

                responsive: true

            }

        });

    }
    else{

        chart.data.labels = timeHistory;

        chart.data.datasets[0].data =
        tempHistory;

        chart.update();

    }

}
});