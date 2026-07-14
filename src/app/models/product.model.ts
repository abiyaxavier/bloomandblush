/**
 * Shape returned by DummyJSON for a single product.
 * https://dummyjson.com/docs/products
 *
 * Only the fields this app actually consumes are declared as required;
 * everything else DummyJSON sends back is captured loosely so nothing
 * breaks if their payload grows over time.
 */
export interface DummyJsonProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  category?: string;
  brand?: string;
  rating?: number;
  stock?: number;
  thumbnail: string;
  images?: string[];
}

/** Shape of GET https://dummyjson.com/products (list endpoint is paginated/wrapped). */
export interface DummyJsonProductListResponse {
  products: DummyJsonProduct[];
  total: number;
  skip: number;
  limit: number;
}

/**
 * App-facing Product model.
 *
 * Field names intentionally mirror what the existing templates
 * (card.html, element.html) already bind to (id, title, description,
 * price, image), so swapping the API underneath ApiService required no
 * template changes. `image` is populated from DummyJSON's `thumbnail`.
 */
export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  category?: string;
  brand?: string;
  rating?: number;
  stock?: number;
}

/** Maps a raw DummyJSON product onto the app's Product model. */
export function toProduct(raw: DummyJsonProduct): Product {
  return {
    id: raw.id,
    title: raw.title,
    description: raw.description,
    price: raw.price,
    image: raw.thumbnail,
    category: raw.category,
    brand: raw.brand,
    rating: raw.rating,
    stock: raw.stock,
  };
}
