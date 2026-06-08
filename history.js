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

const historyRef = ref(database, "history");

const searchInput =
document.getElementById("searchInput");

onValue(historyRef, (snapshot) => {

    const tbody =
    document.querySelector("#historyTable tbody");

    tbody.innerHTML = "";

    const data = snapshot.val();

    let no = 1;

    for(let key in data){

    const rowData = data[key];

    const searchValue =
    searchInput.value.toLowerCase();

    if(

        rowData.temperature
        .toString()
        .includes(searchValue)

        ||

        rowData.status
        .toLowerCase()
        .includes(searchValue)

        ||

        rowData.time
        .toLowerCase()
        .includes(searchValue)

    ){

        tbody.innerHTML += `

        <tr>

            <td>${no}</td>

            <td>${rowData.temperature} °C</td>

            <td>${rowData.status}</td>

            <td>${rowData.runtime} s</td>

            <td>${rowData.time}</td>

        </tr>

        `;

        no++;

    }

}
});
searchInput.addEventListener("input", () => {

    onValue(historyRef, (snapshot) => {

        const tbody =
        document.querySelector("#historyTable tbody");

        tbody.innerHTML = "";

        const data = snapshot.val();

        let no = 1;

        for(let key in data){

            const rowData = data[key];

            const searchValue =
            searchInput.value.toLowerCase();

            if(

                rowData.temperature
                .toString()
                .includes(searchValue)

                ||

                rowData.status
                .toLowerCase()
                .includes(searchValue)

                ||

                rowData.time
                .toLowerCase()
                .includes(searchValue)

            ){

                tbody.innerHTML += `

                <tr>

                    <td>${no}</td>

                    <td>${rowData.temperature} °C</td>

                    <td>${rowData.status}</td>

                    <td>${rowData.runtime} s</td>

                    <td>${rowData.time}</td>

                </tr>

                `;

                no++;

            }

        }

    });

});