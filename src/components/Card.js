import Link from "next/link";

const Card = ({ product }) => {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Product Image */}
      <div className="flex h-64 w-full items-center justify-center overflow-hidden rounded-t-xl bg-muted p-5">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product Details */}
      <div className="space-y-3 p-5">
        {/* Category */}
        <span className="inline-block rounded-full bg-muted px-3 py-1 text-xs font-medium capitalize text-muted-foreground">
          {product.category}
        </span>

        {/* Title */}
        <h2 className="line-clamp-2 text-lg font-semibold text-foreground">
          {product.title}
        </h2>

        {/* Description */}
        <p className="line-clamp-3 text-sm text-muted-foreground">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="text-yellow-500">⭐</span>
            <span className="font-medium">{product.rating.rate}</span>
            <span className="text-sm text-muted-foreground">
              ({product.rating.count} reviews)
            </span>
          </div>

          <p className="text-2xl font-bold text-green-600 dark:text-green-500">
            ${product.price}
          </p>
        </div>

        {/* Button */}
        <button className="w-full rounded-lg bg-primary py-3 text-primary-foreground transition-colors hover:bg-primary/90">
          Add to Cart
        </button>
      </div>
    </Link>
  );
};

export default Card;
