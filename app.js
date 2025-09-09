let api = 'http://www.omdbapi.com/?apikey=43a7d9da&t=';

let input = document.querySelector('#movieName');
let button = document.querySelector('button');
let title = document.querySelector('#title');
let genre = document.querySelector('#genre');
let actors = document.querySelector('#actors');
let directors = document.querySelector('#directors');
let awards = document.querySelector('#awards');
let collection = document.querySelector('#collection');
let lang = document.querySelector('#ln');
let imdb = document.querySelector('#ratings');
let desc = document.querySelector('#desc');
let poster = document.querySelector('#poster');

let card = document.querySelector(".card")
let error = document.querySelector(".error")
let suggestion = document.querySelector(".suggestion")


input.addEventListener("keypress",(event)=>{
    if(event.key == 'Enter'){
        event.preventDefault();
        button.click();
    }
})


function search(){
    let searchQuery = api + input.value;
    fetch(searchQuery).then(data=>data.json()).then((data)=>{
        
        console.log(data)
        if(data.Response === 'False'){
            error.classList.remove('hidden')
            card.classList.add('hidden')
        }
        else{
            error.classList.add('hidden')
            card.classList.remove('hidden')
            title.innerText = data.Title;
            genre.innerText = data.Genre;
            actors.innerText = data.Actors;
            directors.innerText = data.Director;
            awards.innerText = data.Awards;
            collection.innerText = data.BoxOffice;
            lang.innerText = data.Language;
            imdb.innerText = data.imdbRating;
            desc.innerText = data.Plot;
            poster.src = data.Poster
            if(data.imdbRating >= 8){
                suggestion.innerText = "Must Watch";
            }
            else if(data.imdbRating >= 7 & data.imdbRating < 8){
                suggestion.innerText = "Worth Watching";
            }
            else if(data.imdbRating >= 5 & data.imdbRating < 7){
                suggestion.innerText = "One-time Watch";
            }
            else{
                suggestion.innerText = "Not worth your time";
            }

            setTimeout(()=>{
                input.value=""
            },500)
        }
    })
}

