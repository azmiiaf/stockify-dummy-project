import { Link } from "react-router";
import type { Product } from "../../types/product";
import ProductThumbnail from "../elements/ProductThumbnail";

const getStockBadge = (stock: number) => {
  if (stock === 0) return { label: "Out of Stock", className: "text-red-600" };
  if (stock <= 10) return { label: "Low Stock", className: "text-amber-600" };
  return { label: "In Stock", className: "text-emerald-600" };
};

const RecentProducts = ({ products }: { products: Product[] }) => {
  return (
    <div className="lg:col-span-6">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-neutral-900">
          Recent Products
        </h3>
        <Link
          to="/products"
          className="text-xs font-medium text-indigo-600 transition hover:text-indigo-700"
        >
          View all &rarr;
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-neutral-200 bg-neutral-50 text-xs font-medium text-neutral-500">
            <tr>
              <th className="px-4 py-2.5">Product</th>
              <th className="px-4 py-2.5 text-right">Price</th>
              <th className="px-4 py-2.5 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {products.map((product) => {
              const badge = getStockBadge(product.stock);
              return (
                <tr
                  key={product.id}
                  className="transition-colors hover:bg-neutral-50"
                >
                  <td className="px-4 py-2.5">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <ProductThumbnail
                        src={product.images?.[0]}
                        alt={product.title}
                        size="sm"
                      />
                      <Link
                        to={`/products/${product.id}`}
                        className="truncate font-medium text-neutral-800 hover:text-indigo-600"
                      >
                        {product.title}
                      </Link>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-right tabular-nums text-neutral-700">
                    ${product.price.toFixed(2)}
                  </td>
                  <td
                    className={`px-4 py-2.5 text-right text-xs font-medium ${badge.className}`}
                  >
                    {badge.label}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentProducts;
