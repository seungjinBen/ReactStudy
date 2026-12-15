import * as real from "./youtube";
import * as mock from "./mock";

export const youtubeApi =
  import.meta.env.VITE_USE_MOCK === "true" ? mock : real;
