import { Link, useNavigate, useParams } from "react-router";
import PageShell from "../components/elements/PageShell";
import ProductForm from "../components/products/ProductForm";
import { useProductById } from "../hooks/useProductById";
import { useUpdateProduct } from "../hooks/useUpdateProduct";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const productId = Number(id);
  const { data, isLoading, isError } = useProductById(productId);
  const {
    mutate,
    isPending,
    isError: isUpdateError,
    error: updateError,
  } = useUpdateProduct();

  return (
    <PageShell maxWidth="2xl">
      <div className="mb-6">
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 transition hover:text-neutral-900"
        >
          <span aria-hidden="true">&larr;</span>
          Back to Products
        </Link>
        <h2 className="mt-2 text-xl font-semibold tracking-tight text-neutral-900">
          Edit Product
        </h2>
        <p className="mt-0.5 text-sm text-neutral-500">
          Update product details (ID #{id}).
        </p>
      </div>

      {isLoading && (
        <p className="text-sm text-neutral-500">Loading product...</p>
      )}
      {isError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          Failed to load product data.
        </div>
      )}
      {!isLoading && !isError && !data && (
        <p className="text-sm text-neutral-500">Product not found.</p>
      )}
      {data && (
        <ProductForm
          key={data.id}
          initialValues={{
            title: data.title,
            category: data.category,
            price: String(data.price),
            stock: String(data.stock),
            imageUrl: data.images?.[0] ?? "",
          }}
          isPending={isPending}
          serverError={
            isUpdateError
              ? (updateError?.message ?? "Failed to update product.")
              : undefined
          }
          submitLabel="Update Product"
          pendingLabel="Updating..."
          secondaryAction="cancel"
          onSubmit={(payload) =>
            mutate(
              { id: data.id, payload },
              {
                onSuccess: (updated) => {
                  navigate("/products", {
                    state: {
                      feedback: `Product "${updated.title}" updated (simulated by DummyJSON).`,
                    },
                  });
                },
              },
            )
          }
        />
      )}
    </PageShell>
  );
};

export default EditProduct;
