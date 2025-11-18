let numberOfFilms;

function start() {
  while (numberOfFilms == "" || numberOfFilms == null || isNaN(numberOfFilms)) {
    numberOfFilms = +prompt("Сколько фильмов вы уже посмотрели?");
  }
  return numberOfFilms;
}

numberOfFilms = start();

const personalMovieDB = {
  count: numberOfFilms,
  movies: {},
  actors: {},
  genres: {},
  privat: false,
};

function checkFilmsAmmount() {
  if (personalMovieDB.count < 10) {
    alert("Просмотрено довольно мало фильмов");
  } else if (personalMovieDB.count >= 10 && personalMovieDB.count <= 30) {
    alert("Вы классический зритель");
  } else if (personalMovieDB.count > 30) {
    alert("Вы киноман!");
  } else alert("Ошибка");
}

function rememberMyFilms() {
  for (let i = 0; i < numberOfFilms; i++) {
    const a = prompt("Один из последних просмотренных фильмов?");
    const b = prompt("На сколько оцените его?");
    if (
      a != null &&
      b != null &&
      a != "" &&
      b != "" &&
      a.length < 50 &&
      b.length < 50
    ) {
      personalMovieDB.movies[a] = b;
      console.log("done");
    } else {
      console.log("error");
      i--;
    }
  }
}

function genres() {
  for (let i = 0; i < 3; i++) {
    personalMovieDB.genres[i] = prompt(
      `Ваш любимый жанр под номером ${i + 1}?`
    );
  }
}

function showMyDB(personalMovieDB) {
  if (personalMovieDB.privat == false) {
    console.log(personalMovieDB);
  }
}

checkFilmsAmmount();
rememberMyFilms();
genres();
showMyDB(personalMovieDB);
