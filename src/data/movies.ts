import { Movie } from '../types';

export const movies: Movie[] = [
  {
    id: 1,
    title: "The Shawshank Redemption",
    mpaaRating: "R",
    releaseYear: 1994,
    genres: ["Drama", "Crime"],
    leadActors: ["Tim Robbins", "Morgan Freeman"],
    director: "Frank Darabont",
    rtScore: 91
  },
  {
    id: 2,
    title: "The Godfather",
    mpaaRating: "R",
    releaseYear: 1972,
    genres: ["Drama", "Crime"],
    leadActors: ["Marlon Brando", "Al Pacino"],
    director: "Francis Ford Coppola",
    rtScore: 97
  },
  {
    id: 3,
    title: "The Dark Knight",
    mpaaRating: "PG-13",
    releaseYear: 2008,
    genres: ["Action", "Crime", "Drama"],
    leadActors: ["Christian Bale", "Heath Ledger"],
    director: "Christopher Nolan",
    rtScore: 94
  },
  {
    id: 4,
    title: "Pulp Fiction",
    mpaaRating: "R",
    releaseYear: 1994,
    genres: ["Crime", "Drama"],
    leadActors: ["John Travolta", "Samuel L. Jackson"],
    director: "Quentin Tarantino",
    rtScore: 92
  },
  {
    id: 5,
    title: "Forrest Gump",
    mpaaRating: "PG-13",
    releaseYear: 1994,
    genres: ["Drama", "Romance"],
    leadActors: ["Tom Hanks", "Robin Wright"],
    director: "Robert Zemeckis",
    rtScore: 71
  },
  {
    id: 6,
    title: "Inception",
    mpaaRating: "PG-13",
    releaseYear: 2010,
    genres: ["Action", "Sci-Fi", "Thriller"],
    leadActors: ["Leonardo DiCaprio", "Joseph Gordon-Levitt"],
    director: "Christopher Nolan",
    rtScore: 87
  },
  {
    id: 7,
    title: "The Matrix",
    mpaaRating: "R",
    releaseYear: 1999,
    genres: ["Action", "Sci-Fi"],
    leadActors: ["Keanu Reeves", "Laurence Fishburne"],
    director: "Lana Wachowski",
    rtScore: 83
  },
  {
    id: 8,
    title: "Goodfellas",
    mpaaRating: "R",
    releaseYear: 1990,
    genres: ["Crime", "Drama"],
    leadActors: ["Robert De Niro", "Ray Liotta"],
    director: "Martin Scorsese",
    rtScore: 96
  },
  {
    id: 9,
    title: "The Lord of the Rings: The Return of the King",
    mpaaRating: "PG-13",
    releaseYear: 2003,
    genres: ["Adventure", "Drama", "Fantasy"],
    leadActors: ["Elijah Wood", "Viggo Mortensen"],
    director: "Peter Jackson",
    rtScore: 93
  },
  {
    id: 10,
    title: "Star Wars: Episode V - The Empire Strikes Back",
    mpaaRating: "PG",
    releaseYear: 1980,
    genres: ["Action", "Adventure", "Fantasy"],
    leadActors: ["Mark Hamill", "Harrison Ford"],
    director: "Irvin Kershner",
    rtScore: 94
  },
  {
    id: 11,
    title: "Interstellar",
    mpaaRating: "PG-13",
    releaseYear: 2014,
    genres: ["Adventure", "Drama", "Sci-Fi"],
    leadActors: ["Matthew McConaughey", "Anne Hathaway"],
    director: "Christopher Nolan",
    rtScore: 73
  },
  {
    id: 12,
    title: "Parasite",
    mpaaRating: "R",
    releaseYear: 2019,
    genres: ["Comedy", "Drama", "Thriller"],
    leadActors: ["Song Kang-ho", "Lee Sun-kyun"],
    director: "Bong Joon-ho",
    rtScore: 98
  },
  {
    id: 13,
    title: "The Silence of the Lambs",
    mpaaRating: "R",
    releaseYear: 1991,
    genres: ["Crime", "Drama", "Thriller"],
    leadActors: ["Jodie Foster", "Anthony Hopkins"],
    director: "Jonathan Demme",
    rtScore: 95
  },
  {
    id: 14,
    title: "Saving Private Ryan",
    mpaaRating: "R",
    releaseYear: 1998,
    genres: ["Drama", "War"],
    leadActors: ["Tom Hanks", "Matt Damon"],
    director: "Steven Spielberg",
    rtScore: 93
  },
  {
    id: 15,
    title: "The Green Mile",
    mpaaRating: "R",
    releaseYear: 1999,
    genres: ["Crime", "Drama", "Fantasy"],
    leadActors: ["Tom Hanks", "Michael Clarke Duncan"],
    director: "Frank Darabont",
    rtScore: 79
  },
  {
    id: 16,
    title: "Spirited Away",
    mpaaRating: "PG",
    releaseYear: 2001,
    genres: ["Animation", "Adventure", "Family"],
    leadActors: ["Rumi Hiiragi", "Miyu Irino"],
    director: "Hayao Miyazaki",
    rtScore: 96
  },
  {
    id: 17,
    title: "The Lion King",
    mpaaRating: "G",
    releaseYear: 1994,
    genres: ["Animation", "Adventure", "Drama"],
    leadActors: ["Matthew Broderick", "James Earl Jones"],
    director: "Roger Allers",
    rtScore: 93
  },
  {
    id: 18,
    title: "Gladiator",
    mpaaRating: "R",
    releaseYear: 2000,
    genres: ["Action", "Adventure", "Drama"],
    leadActors: ["Russell Crowe", "Joaquin Phoenix"],
    director: "Ridley Scott",
    rtScore: 80
  },
  {
    id: 19,
    title: "The Departed",
    mpaaRating: "R",
    releaseYear: 2006,
    genres: ["Crime", "Drama", "Thriller"],
    leadActors: ["Leonardo DiCaprio", "Matt Damon"],
    director: "Martin Scorsese",
    rtScore: 90
  },
  {
    id: 20,
    title: "Avengers: Endgame",
    mpaaRating: "PG-13",
    releaseYear: 2019,
    genres: ["Action", "Adventure", "Drama"],
    leadActors: ["Robert Downey Jr.", "Chris Evans"],
    director: "Anthony Russo",
    rtScore: 94
  },
  {
    id: 21,
    title: "Toy Story",
    mpaaRating: "G",
    releaseYear: 1995,
    genres: ["Animation", "Adventure", "Comedy"],
    leadActors: ["Tom Hanks", "Tim Allen"],
    director: "John Lasseter",
    rtScore: 100
  },
  {
    id: 22,
    title: "Jurassic Park",
    mpaaRating: "PG-13",
    releaseYear: 1993,
    genres: ["Action", "Adventure", "Sci-Fi"],
    leadActors: ["Sam Neill", "Laura Dern"],
    director: "Steven Spielberg",
    rtScore: 91
  },
  {
    id: 23,
    title: "Titanic",
    mpaaRating: "PG-13",
    releaseYear: 1997,
    genres: ["Drama", "Romance"],
    leadActors: ["Leonardo DiCaprio", "Kate Winslet"],
    director: "James Cameron",
    rtScore: 88
  },
  {
    id: 24,
    title: "Back to the Future",
    mpaaRating: "PG",
    releaseYear: 1985,
    genres: ["Adventure", "Comedy", "Sci-Fi"],
    leadActors: ["Michael J. Fox", "Christopher Lloyd"],
    director: "Robert Zemeckis",
    rtScore: 93
  },
  {
    id: 25,
    title: "Schindler's List",
    mpaaRating: "R",
    releaseYear: 1993,
    genres: ["Biography", "Drama", "History"],
    leadActors: ["Liam Neeson", "Ralph Fiennes"],
    director: "Steven Spielberg",
    rtScore: 98
  }
];

export function getRandomMovie(): Movie {
  const randomIndex = Math.floor(Math.random() * movies.length);
  return movies[randomIndex];
}
