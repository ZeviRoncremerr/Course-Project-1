"use strict";

let numberOfFilms;

function start() {
  console.log("Функция запущена");
  while (
    numberOfFilms == "" ||
    numberOfFilms == undefined ||
    numberOfFilms == null ||
    isNaN(numberOfFilms)
  ) {
    numberOfFilms = +prompt("Сколько фильмов вы уже посмотрели?");
  }
  return numberOfFilms;
}

numberOfFilms = start();

const personalMovieDB = {
  count: numberOfFilms,
  movies: {},
  actors: {},
  genres: [],
  privat: true,

  toggleVisible: function () {
    if (personalMovieDB.privat == false) {
      personalMovieDB.privat = true;
    } else personalMovieDB.privat = false;
  },

  checkFilmsAmmount: function () {
    if (personalMovieDB.count < 10) {
      alert("Просмотрено довольно мало фильмов");
    } else if (personalMovieDB.count >= 10 && personalMovieDB.count <= 30) {
      alert("Вы классический зритель");
    } else if (personalMovieDB.count > 30) {
      alert("Вы киноман!");
    } else alert("Ошибка");
  },

  rememberMyFilms: function () {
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
  },

  makeGenres: function () {
    for (let i = 0; i < 3; i++) {
      personalMovieDB.genres[i] = prompt(
        `Ваш любимый жанр под номером ${i + 1}?`
      );
      if (
        personalMovieDB.genres[i] == "" ||
        personalMovieDB.genres[i] == undefined ||
        personalMovieDB.genres[i] == null
      ) {
        i--;
      }
    }
    personalMovieDB.genres.forEach((element, i) => {
      console.log(`Любимый жанр ${i + 1} - это ${element}`);
    });
  },

  showMyDB: function (personalMovieDB) {
    if (personalMovieDB.privat == false) {
      console.log(personalMovieDB);
    }
  },
};

personalMovieDB.checkFilmsAmmount();
personalMovieDB.rememberMyFilms();
personalMovieDB.makeGenres();
personalMovieDB.toggleVisible();
personalMovieDB.showMyDB(personalMovieDB);
