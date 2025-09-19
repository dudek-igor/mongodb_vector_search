import { type IMovie, Movie } from "./movies.model.js";

export type MovieSimilaritySearchResult = Pick<IMovie, "title" | "plot"> & {
  score: number;
};

export default class MoviesService {
  public async similaritySearch(queryVector: number[]) {
    const pipeline = [
      {
        $vectorSearch: {
          filter: {
            year: { $lt: 1950 },
          },
          index: "vector_index",
          path: "plot_embedding",
          queryVector,
          numCandidates: 150,
          limit: 10,
        },
      },
      {
        $project: {
          _id: 0,
          title: 1,
          plot: 1,
          score: {
            $meta: "vectorSearchScore",
          },
        },
      },
    ];

    return await Movie.aggregate<MovieSimilaritySearchResult>(pipeline);
  }
}
