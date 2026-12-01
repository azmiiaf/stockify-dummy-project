const Header = () => {
  return (
    <header className="mb-6 flex items-center justify-between border-b border-neutral-200 pb-4">
      <div>
        <h1 className="text-sm font-medium text-neutral-500">
          Product Management
        </h1>
      </div>
      <div className="flex items-center gap-2.5">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-900 text-xs font-medium text-white">
          A
        </div>
        <span className="text-sm font-medium text-neutral-700">Admin</span>
      </div>
    </header>
  );
};

export default Header;
