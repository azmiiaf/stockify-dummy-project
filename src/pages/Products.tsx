import { useState } from "react";
import { Link, useLocation } from "react-router";
import PageShell from "../components/elements/PageShell";
import ProductsTable from "../components/products/ProductsTable";
import { useDeleteProduct } from "../hooks/useDeleteProduct";
import { useProducts } from "../hooks/useProducts";

const Products = () => {
  const location = useLocation();
  const routeFeedback = (location.state as { feedback?: string } | null)
    ?.feedback;

  const { data, isLoading, isError } = useProducts();
  const {
    mutate: deleteProductMutate,
    isPending: isDeleting,
    isError: isDeleteError,
    error: deleteError,
  } = useDeleteProduct();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [actionFeedback, setActionFeedback] = useState<string | null>(
    routeFeedback ?? null,
  );

  const handleDelete = (id: number, title: string) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    setDeletingId(id);
    setActionFeedback(null);
    deleteProductMutate(id, {
      onSuccess: () => {
        setActionFeedback(
          `Product "${title}" deleted (simulated by DummyJSON).`,
        );
      },
      onSettled: () => setDeletingId(null),
    });
  };

  if (isLoading) {
    return (
      <PageShell>
        <p className="text-sm text-neutral-500">Loading Products...</p>
      </PageShell>
    );
  }
  if (isError) {
    return (
      <PageShell>
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          Failed to Load Products
        </div>
      </PageShell>
    );
  }
  if (!data) {
    return (
      <PageShell>
        <p className="text-sm text-neutral-500">Product data not found</p>
      </PageShell>
    );
  }

  const filteredProducts = data.products.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase().trim()) &&
      item.category.toLowerCase().includes(category.toLowerCase().trim()),
  );

  return (
    <PageShell>
      <section className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-neutral-900">
            Products
          </h2>
          <p className="mt-0.5 text-sm text-neutral-500">
            {data.products.length} total products
          </p>
        </div>
        <Link
          to="/products/add"
          className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          + Add Product
        </Link>
      </section>

      {actionFeedback && (
        <div className="mb-4 flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-700">
          <span>{actionFeedback}</span>
          <button
            type="button"
            onClick={() => setActionFeedback(null)}
            className="ml-4 text-xs font-medium text-emerald-700 hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {isDeleteError && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
          {deleteError?.message ?? "Failed to delete product."}
        </div>
      )}

      <section className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:max-w-xs"
        />
        <select
          className="rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-sm text-neutral-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="beauty">Beauty</option>
          <option value="fragrances">Fragrances</option>
          <option value="furniture">Furniture</option>
          <option value="groceries">Groceries</option>
        </select>
      </section>

      <ProductsTable
        products={filteredProducts}
        deletingId={deletingId}
        isDeleting={isDeleting}
        onDelete={handleDelete}
      />
    </PageShell>
  );
};

export default Products;
