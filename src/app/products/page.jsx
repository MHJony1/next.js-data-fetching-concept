import ProductCard from "@/components/ProductCard";


const getProducts = async () => { 
  const res = await fetch("http://localhost:5000/products", {
    next: {revalidate: 10}
  });
  return res.json();
};

const ProductsPage = async () => { 
  const products = await getProducts();

  return (
    <div className="max-w-7xl mx-auto mt-8">
      <h2 className="text-2xl font-semibold mb-6">Products: {products?.length}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-10 bg-gray-100 rounded-xl">
        {products?.map((product) => (
         <ProductCard key={product.id} product={product}></ProductCard>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage; 