// const btns = document.querySelectorAll('.btns');
// const bbtn = document.getElementById("bbtn");
const home = document.getElementById('home');
const second = document.getElementById('second');
// const close = document.getElementById('close');








// bbtn.addEventListener("click",function(){
// home.classList.add("d-none");
// second.classList.remove('d-none');
// })

// close.addEventListener("click",function(){
//     second.classList.add('d-none');
//     home.classList.remove('d-none');
// })

const rowBody = document.getElementById("rowBody");

const btns = document.querySelectorAll('.btns');

btns.forEach(function(btn){
    btn.addEventListener('click', function(){
        let gameName = btn.innerHTML.trim().toLocaleLowerCase();
      //  console.log(gameName);
       
        getGames(gameName);
    })
})

async function getGames(gener="Action") {
    
    const url = `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${gener}`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '89ca9130fdmsh326848b51486f62p1528e1jsn747c51c13787',
            'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
        }
    };
    
    try {
        const response = await fetch(url, options);
        const result = await response.json();
        displayHome(result)
        // console.log(result);
    } catch (error) {
        console.error(error);
    }
}



async function getDetails(id="440") {
    
const url = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '89ca9130fdmsh326848b51486f62p1528e1jsn747c51c13787',
		'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.json();
    displayCard(result)
	console.log(result);
} catch (error) {
	console.error(error);
}
}
// getDetails();

function displayHome(arr){
  let box="";
  for(let i = 0; i < arr.length; i++){
    box+=`
      <div class="col-lg-3 col-md-4 col-sm-6 mb-5">
        <div class="card game-card1" id="${arr[i].id}">
          <img src="${arr[i].thumbnail}" class="card-img-top">
          <div class="card-body">
            <h5 class="card-title text-info">${arr[i].title}</h5>
            <p class="card-text">${arr[i].short_description}</p>
          </div>
          <div class="card-footer">
            <span class="badge bg-success">${arr[i].genre}</span>
            <span class="badge bg-primary">free</span>
          </div>
        </div>
      </div>`;
  }
  rowBody.innerHTML = box;

  document.querySelectorAll('.game-card1').forEach(card => {
    card.addEventListener('click', () => {
      getDetails(card.id);
      // console.log(card.id);
      
    });
  });
}




// const second = document.getElementById("second");

function displayCard(result){
second.classList.remove('d-none');
home.classList.add('d-none');
let box="";
box+=` <div id="cardBody" class="game-card">
     <button id="close" type="button" class="btn-close left-btn" aria-label="Close"></button>
<img src="${result.thumbnail}" alt="Game Image">

    <div class="game-info">
      <h2>Details Game</h2>
      <h1>${result.title}</h1>
      <div class="tags">
        <span class="bg-success text-white">${result.genre}</span>
        <span class="bg-success text-white">${result.platform}</span>
        <span class="live bg-success text-white">${result.status}</span>
        <br/>
         <a href="${result.freetogame_profile_url}" target="_blank" class="btn btn-primary my-3">Play Now</a>
      </div>
      <p>
      ${result.description}
      </p>
    </div>
  </div> `

second.innerHTML=box;

  history.pushState({id: result.id}, "", `?game=${result.id}`);

  document.getElementById("close").addEventListener("click", () => {
    second.classList.add('d-none');
    home.classList.remove('d-none');
    history.pushState({}, "", "/");  
  });


  document.getElementById("close").addEventListener("click", () => {
    second.classList.add('d-none');
    home.classList.remove('d-none');

  });
}


getGames();

// window.addEventListener("DOMContentLoaded", () => {
//   const params = new URLSearchParams(window.location.search);
//   const gameId = params.get("game");
//   if (gameId) {
//     getDetails(gameId);
//   } else {
//     getGames();
//   }
// });

//-------------------------------------------------------------------


// window.onpopstate = (event) => {
//   if (event.state && event.state.id) {
     
//     getDetails(event.state.id);
//   } else {
  
//     second.classList.add('d-none');
//     home.classList.remove('d-none');
//   }
// };


//----------------------------------------------------------------------


// window.onload=()=>{
//   const cards=querySelectorAll('.col-lg-3')
//     cards.forEach((card)=>{
// card.addEventListener('click',()=>{
//     console.log('kk');
//     second.classList.remove('d-none')
//     getDetails(card.id)
// })
// console.log(cards);

//     })
// }