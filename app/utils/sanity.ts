import { createClient } from "@sanity/client";

export const sanity = createClient({
  projectId: "4mxxbd7i",
  dataset: "production", // usually "production"
  apiVersion: "2025-09-17", // today’s date, ensures fresh API
  useCdn: true, // `true` = faster, cached, good for public data
});

export const breadsQuery = `*[_type == "breadType"]{
    _id,
    name,
    price,
    "imageUrl": image.asset->url,
    category,
    description,
    includes,
    featured,
    discount,
    options[] {
      _key,
      name,
      price,
      "imageUrl": image.asset->url,
      description,
      includes,
      discount
    }
  }`;
