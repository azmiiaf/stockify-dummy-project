import { Link } from "react-router";
import type { Product } from "../../types/product";
import ProductThumbnail from "../elements/ProductThumbnail";

interface Props {
  products: Product[];
  deletingId: number | null;
  isDeleting: boolean;
  onDelete: (id: number, title: string) => void;
}

const ProductsTable = ({
  products,
  deletingId,
  isDeleting,
  onDelete,
}: Props) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="border-b border-neutral-200 bg-neutral-50 text-xs font-medium uppercase tracking-wide text-neutral-500">
          <tr>
            <th className="px-5 py-3">ID</th>
            <th className="px-5 py-3">Product</th>
            <th className="px-5 py-3">Category</th>
            <th className="px-5 py-3 text-right">Price</th>
            <th className="px-5 py-3 text-right">Stock</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-neutral-100">
          {products.length > 0 ? (
            products.map((product) => (
              <tr
                key={product.id}
                className="transition-colors hover:bg-neutral-50"
              >
                <td className="px-5 py-3 tabular-nums text-neutral-400">
                  #{product.id}
                </td>

                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <ProductThumbnail
                      src={product.images?.[0]}
                      alt={product.title}
                    />
                    <Link
                      to={`/products/${product.id}`}
                      className="font-medium text-neutral-800 hover:text-indigo-600"
                    >
                      {product.title}
                    </Link>
                  </div>
                </td>

                <td className="px-5 py-3">
                  <span className="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-xs font-medium capitalize text-neutral-600">
                    {product.category}
                  </span>
                </td>

                <td className="px-5 py-3 text-right font-medium tabular-nums text-neutral-800">
                  ${product.price.toLocaleString("en-US")}
                </td>

                <td className="px-5 py-3 text-right tabular-nums">
                  <span
                    className={`text-xs font-medium ${
                      product.stock <= 10 ? "text-red-600" : "text-emerald-600"
                    }`}
                  >
                    {product.stock} units
                  </span>
                </td>

                <td className="px-5 py-3 text-right">
                  <div className="inline-flex items-center gap-3 text-xs font-medium">
                    <Link
                      to={`/products/${product.id}/edit`}
                      className="text-indigo-600 transition hover:text-indigo-800"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => onDelete(product.id, product.title)}
                      disabled={isDeleting && deletingId === product.id}
                      className="text-red-600 transition hover:text-red-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isDeleting && deletingId === product.id
                        ? "Deleting..."
                        : "Delete"}
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={6}
                className="py-10 text-center text-sm text-neutral-500"
              >
                No Products Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductsTable;
