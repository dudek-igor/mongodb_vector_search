import { connect, set } from "mongoose";

import { environment } from "~/config/environment.config.js";

export const connectToDatabase = async () => {
  const options = {
    dbName: "sample_mflix",
  };

  if (environment.NODE_ENV !== "production") set("debug", true);

  await connect(environment.MONGODB_URI, options);
};
