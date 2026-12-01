import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import type { AddProductPayload } from "../../types/product";

const BASE_CATEGORIES = ["beauty", "fragrances", "furniture", "groceries"];

interface Props {
  initialValues?: {
    title: string;
    category: string;
    price: string;
    stock: string;
    imageUrl: string;
  };
  onSubmit: (payload: AddProductPayload) => void;
  isPending: boolean;
  serverError?: string;
  submitLabel: string;
  pendingLabel: string;
  secondaryAction: "reset" | "cancel";
}

const ProductForm = ({
  initialValues,
  onSubmit,
  isPending,
  serverError,
  submitLabel,
  pendingLabel,
  secondaryAction,
}: Props) => {
  const initialCategory = initialValues?.category ?? BASE_CATEGORIES[0];
  const categories = BASE_CATEGORIES.includes(initialCategory)
    ? BASE_CATEGORIES
    : [initialCategory, ...BASE_CATEGORIES];

  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [category, setCategory] = useState(initialCategory);
  const [price, setPrice] = useState(initialValues?.price ?? "");
  const [stock, setStock] = useState(initialValues?.stock ?? "");
  const [imageUrl, setImageUrl] = useState(initialValues?.imageUrl ?? "");
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleReset = () => {
    setTitle("");
    setCategory(BASE_CATEGORIES[0]);
    setPrice("");
    setStock("");
    setImageUrl("");
    setValidationError(null);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidationError(null);

    const trimmedTitle = title.trim();
    const parsedPrice = Number(price);
    const parsedStock = Number(stock);

    if (!trimmedTitle) {
      setValidationError("Product title is required.");
      return;
    }
    if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
      setValidationError("Price must be a valid non-negative number.");
      return;
    }
    if (!Number.isInteger(parsedStock) || parsedStock < 0) {
      setValidationError("Stock must be a valid non-negative whole number.");
      return;
    }

    const trimmedImage = imageUrl.trim();
    onSubmit({
      title: trimmedTitle,
      category,
      price: parsedPrice,
      stock: parsedStock,
      images: trimmedImage ? [trimmedImage] : [],
    });
  };

  const inputClass =
    "w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  return (
    <section className="rounded-xl border border-neutral-200 bg-white p-5 sm:p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        {(validationError || serverError) && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
            {validationError ?? serverError}
          </div>
        )}

        <div>
          <label
            htmlFor="title"
            className="mb-1.5 block text-xs font-medium text-neutral-700"
          >
            Product Name
          </label>
          <input
            id="title"
            type="text"
            placeholder="e.g. Wireless Mouse"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="price"
              className="mb-1.5 block text-xs font-medium text-neutral-700"
            >
              Price
            </label>
            <div className="flex items-center overflow-hidden rounded-lg border border-neutral-200 bg-white transition focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
              <span className="border-r border-neutral-200 bg-neutral-50 px-3 py-2 text-sm text-neutral-500">
                $
              </span>
              <input
                id="price"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                className="w-full bg-white px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="stock"
              className="mb-1.5 block text-xs font-medium text-neutral-700"
            >
              Stock
            </label>
            <input
              id="stock"
              type="number"
              min="0"
              step="1"
              placeholder="0"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              required
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="category"
            className="mb-1.5 block text-xs font-medium text-neutral-700"
          >
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`${inputClass} capitalize`}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat} className="capitalize">
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="imageUrl"
            className="mb-1.5 block text-xs font-medium text-neutral-700"
          >
            Image URL{" "}
            <span className="font-normal text-neutral-400">(optional)</span>
          </label>
          <input
            id="imageUrl"
            type="url"
            placeholder="https://example.com/product.jpg"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex flex-col-reverse gap-2.5 border-t border-neutral-100 pt-4 sm:flex-row sm:justify-end">
          {secondaryAction === "reset" ? (
            <button
              type="button"
              onClick={handleReset}
              disabled={isPending}
              className="rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Reset
            </button>
          ) : (
            <Link
              to="/products"
              className="rounded-lg border border-neutral-200 bg-white px-4 py-2 text-center text-sm font-medium text-neutral-700 transition hover:bg-neutral-50"
            >
              Cancel
            </Link>
          )}
          <button
            type="submit"
            disabled={isPending}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? pendingLabel : submitLabel}
          </button>
        </div>
      </form>
    </section>
  );
};

export default ProductForm;
