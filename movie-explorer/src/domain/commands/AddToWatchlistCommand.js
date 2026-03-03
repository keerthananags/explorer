export class AddToWatchlistCommand {
  constructor(movie, dispatch) {
    this.movie = movie;
    this.dispatch = dispatch;
  }

  execute() {
    this.dispatch({
      type: "ADD_TO_WATCHLIST",
      payload: this.movie,
    });
  }

  undo() {
    this.dispatch({
      type: "REMOVE_FROM_WATCHLIST",
      payload: this.movie.id,
    });
  }
}