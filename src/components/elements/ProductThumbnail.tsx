interface Props {
  src?: string;
  alt: string;
  size?: "sm" | "md";
}

const ProductThumbnail = ({ src, alt, size = "md" }: Props) => {
  const sizeClass = size === "sm" ? "h-8 w-8" : "h-9 w-9";

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`${sizeClass} shrink-0 rounded-md border border-neutral-200 object-cover`}
      />
    );
  }

  return (
    <div
      className={`flex ${sizeClass} shrink-0 items-center justify-center rounded-md border border-neutral-200 bg-neutral-100 text-[10px] text-neutral-400`}
    >
      N/A
    </div>
  );
};

export default ProductThumbnail;
