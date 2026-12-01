import { Link, useParams } from "react-router";
import PageShell from "../components/elements/PageShell";
import { useProductById } from "../hooks/useProductById";

const ProductDetail = () => {
  const { id } = useParams();
  const productId = Number(id);
  const { data, isLoading, isError } = useProductById(productId);

  if (isLoading) {
    return (
      <PageShell maxWidth="4xl">
        <p className="text-sm text-neutral-500">Loading...</p>
      </PageShell>
    );
  }

  if (isError) {
    return (
      <PageShell maxWidth="4xl">
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          Failed to Load Data Product
        </div>
      </PageShell>
    );
  }

  if (!data) {
    return (
      <PageShell maxWidth="4xl">
        <p className="text-sm text-neutral-500">Data Product Not Found</p>
      </PageShell>
    );
  }

  return (
    <PageShell maxWidth="4xl">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 transition hover:text-neutral-900"
          >
            <span aria-hidden="true">&larr;</span>
            Back to Products
          </Link>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-neutral-900">
            Product Detail
          </h2>
        </div>
        <Link
          to={`/products/${data.id}/edit`}
          className="rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50"
        >
          Edit Product
        </Link>
      </div>

      <section className="grid grid-cols-1 gap-8 rounded-xl border border-neutral-200 bg-white p-5 sm:grid-cols-12 sm:p-6">
        <div className="flex items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 p-4 sm:col-span-5">
          {data.images?.[0] ? (
            <img
              src={data.images[0]}
              alt={data.title}
              className="max-h-64 w-full object-contain"
            />
          ) : (
            <span className="text-xs text-neutral-400">No image available</span>
          )}
        </div>

        <div className="sm:col-span-7">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium tabular-nums text-neutral-400">
              ID #{data.id}
            </span>
            <span className="text-neutral-300">&middot;</span>
            <span className="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-xs font-medium capitalize text-neutral-600">
              {data.category}
            </span>
          </div>

          <h3 className="mt-2 text-lg font-semibold text-neutral-900">
            {data.title}
          </h3>

          <dl className="mt-6 divide-y divide-neutral-100 border-y border-neutral-100 text-sm">
            <div className="flex items-center justify-between py-3">
              <dt className="text-neutral-500">Price</dt>
              <dd className="font-semibold tabular-nums text-neutral-900">
                ${data.price.toLocaleString("en-US")}
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-neutral-500">Stock</dt>
              <dd
                className={`font-medium tabular-nums ${
                  data.stock <= 10 ? "text-red-600" : "text-emerald-600"
                }`}
              >
                {data.stock} units
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </PageShell>
  );
};

export default ProductDetail;
