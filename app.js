// CLOCK

function updateClock(){

    const now = new Date();

    document.getElementById("clock").innerHTML =
    now.toLocaleTimeString();

    document.getElementById("lastUpdate").innerHTML =
    "Last Update : " + now.toLocaleString();

}

setInterval(updateClock,1000);

updateClock();


// CHART

const ctx =
document.getElementById('tempChart');

if(ctx){

new Chart(ctx, {

type:'line',

data:{

labels:[
'10:00',
'10:05',
'10:10',
'10:15',
'10:20'
],

datasets:[{

label:'Temperature',

data:[
25,
26,
27,
28,
27
],

borderWidth:3,

tension:0.4

}]

},

options:{

responsive:true

}

});

}