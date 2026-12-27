import ProductForm from "../ProductForm";

export const metadata = {
  title: "Add product | Admin",
};

export default function NewProductPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
          Catalog
        </p>
        <h1 className="mt-1 font-serif text-2xl text-[#F5F0E6]">
          Add product
        </h1>
        <p className="mt-1 text-sm text-[#F5F0E6]/50">
          Upload front / side / back from your gallery (Cloudinary) or paste
          image URLs.
        </p>
      </div>

      <ProductForm mode="create" />
    </div>
  );
}