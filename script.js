function darkMode(){
document.body.classList.toggle('dark')
}

const ctx = document.getElementById('grafico');

if(ctx){

new Chart(ctx, {

type: 'line',

data: {

labels: ['Jan','Fev','Mar','Abr','Mai','Jun'],

datasets: [{

label: 'Produção Operacional',

data: [12,19,14,25,30,42],

borderWidth: 4,

tension: 0.4,

fill:true

}]

},

options: {

responsive:true

}

});

}
