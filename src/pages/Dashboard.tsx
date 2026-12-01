import { Link } from "react-router";
import RecentProducts from "../components/dashboard/RecentProducts";
import StockChart from "../components/dashboard/StockChart";
import CardOverview from "../components/elements/CardOverview";
import PageShell from "../components/elements/PageShell";
import { useProducts } from "../hooks/useProducts";

const Dashboard = () => {
  const { data, isLoading, isError } = useProducts();

  if (isLoading) {
    return (
      <PageShell>
        <p className="text-sm text-neutral-500">Loading dashboard...</p>
      </PageShell>
    );
  }

  if (isError) {
    return (
      <PageShell>
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          Failed to Load Products Data
        </div>
      </PageShell>
    );
  }

  if (!data) {
    return (
      <PageShell>
        <p className="text-sm text-neutral-500">Dashboard not Found</p>
      </PageShell>
    );
  }

  const products = data.products;
  const totalProducts = products.length;
  const inStockCount = products.filter((item) => item.stock > 10).length;
  const lowStockCount = products.filter(
    (item) => item.stock > 0 && item.stock <= 10,
  ).length;
  const outOfStockCount = products.filter((item) => item.stock === 0).length;
  const totalStockUnits = products.reduce((acc, item) => acc + item.stock, 0);

  return (
    <PageShell>
      <section className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-neutral-900">
            Overview
          </h2>
          <p className="mt-0.5 text-sm text-neutral-500">
            Inventory summary and recent stock activity
          </p>
        </div>
        <Link
          to="/products/add"
          className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          + Add Product
        </Link>
      </section>

      <section className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <CardOverview
          text="Total Products"
          total={totalProducts}
          badgeText={`${totalStockUnits.toLocaleString("en-US")} units`}
        />
        <CardOverview
          text="In Stock"
          total={inStockCount}
          badgeText="> 10"
          badgeClassName="text-emerald-600"
        />
        <CardOverview
          text="Low Stock"
          total={lowStockCount}
          badgeText="1–10"
          badgeClassName="text-amber-600"
        />
        <CardOverview
          text="Out of Stock"
          total={outOfStockCount}
          badgeText="0"
          badgeClassName="text-red-600"
        />
      </section>

      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <RecentProducts products={products.slice(0, 5)} />
        <StockChart products={products} totalStockUnits={totalStockUnits} />
      </section>
    </PageShell>
  );
};

export default Dashboard;
