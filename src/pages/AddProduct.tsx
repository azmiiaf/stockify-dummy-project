import { Link, useNavigate } from "react-router";
import PageShell from "../components/elements/PageShell";
import ProductForm from "../components/products/ProductForm";
import { useAddProduct } from "../hooks/useAddProduct";

const AddProduct = () => {
  const navigate = useNavigate();
  const { mutate, isPending, isError, error } = useAddProduct();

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
          Add Product
        </h2>
        <p className="mt-0.5 text-sm text-neutral-500">
          Enter product details to add a new item to your inventory.
        </p>
      </div>

      <ProductForm
        isPending={isPending}
        serverError={
          isError ? (error?.message ?? "Failed to add product.") : undefined
        }
        submitLabel="+ Add Product"
        pendingLabel="Saving..."
        secondaryAction="reset"
        onSubmit={(payload) =>
          mutate(payload, {
            onSuccess: (created) => {
              navigate("/products", {
                state: {
                  feedback: `Product "${created.title}" added (simulated by DummyJSON).`,
                },
              });
            },
          })
        }
      />
    </PageShell>
  );
};

export default AddProduct;
