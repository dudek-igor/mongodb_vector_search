import mongoose, { Document, Schema } from "mongoose";

interface IMovie extends Document {
  _id: mongoose.Types.ObjectId;
  plot: string;
  genres: string[];
  runtime: number;
  rated: string;
  cast: string[];
  num_mflix_comments: number;
  poster: string;
  title: string;
  fullplot: string;
  languages: string[];
  released: Date;
  directors: string[];
  writers: string[];
  awards: {
    wins: number;
    nominations: number;
    text: string;
  };
  lastupdated: string;
  year: number;
  imdb: {
    rating: number;
    votes: number;
    id: number;
  };
  countries: string[];
  type: string;
  tomatoes: {
    viewer: {
      rating: number;
      numReviews: number;
      meter: number;
    };
    dvd: Date;
    critic: {
      rating: number;
      numReviews: number;
      meter: number;
    };
    lastUpdated: Date;
    rotten: number;
    production: string;
    fresh: number;
  };
  plot_embedding: Buffer;
  plot_embedding_voyage_3_large: Buffer;
}

const AwardsSchema = new Schema(
  {
    wins: { type: Number, required: true },
    nominations: { type: Number, required: true },
    text: { type: String, required: true },
  },
  { _id: false },
);

const ImdbSchema = new Schema(
  {
    rating: { type: Number, required: true },
    votes: { type: Number, required: true },
    id: { type: Number, required: true },
  },
  { _id: false },
);

const TomatoesViewerSchema = new Schema(
  {
    rating: { type: Number, required: true },
    numReviews: { type: Number, required: true },
    meter: { type: Number, required: true },
  },
  { _id: false },
);

const TomatoesCriticSchema = new Schema(
  {
    rating: { type: Number, required: true },
    numReviews: { type: Number, required: true },
    meter: { type: Number, required: true },
  },
  { _id: false },
);

const TomatoesSchema = new Schema(
  {
    viewer: { type: TomatoesViewerSchema, required: true },
    dvd: { type: Date, required: true },
    critic: { type: TomatoesCriticSchema, required: true },
    lastUpdated: { type: Date, required: true },
    rotten: { type: Number, required: true },
    production: { type: String, required: true },
    fresh: { type: Number, required: true },
  },
  { _id: false },
);

const MovieSchema = new Schema<IMovie>(
  {
    plot: { type: String, required: true },
    genres: [{ type: String, required: true }],
    runtime: { type: Number, required: true },
    rated: { type: String, required: true },
    cast: [{ type: String, required: true }],
    num_mflix_comments: { type: Number, required: true },
    poster: { type: String, required: true },
    title: { type: String, required: true },
    fullplot: { type: String, required: true },
    languages: [{ type: String, required: true }],
    released: { type: Date, required: true },
    directors: [{ type: String, required: true }],
    writers: [{ type: String, required: true }],
    awards: { type: AwardsSchema, required: true },
    lastupdated: { type: String, required: true },
    year: { type: Number, required: true },
    imdb: { type: ImdbSchema, required: true },
    countries: [{ type: String, required: true }],
    type: { type: String, required: true },
    tomatoes: { type: TomatoesSchema, required: true },
    plot_embedding: { type: Buffer, required: true },
    plot_embedding_voyage_3_large: { type: Buffer, required: true },
  },
  {
    timestamps: true,
    collection: "embedded_movies",
  },
);

export const Movie = mongoose.model<IMovie>("Movie", MovieSchema);
export type { IMovie };
