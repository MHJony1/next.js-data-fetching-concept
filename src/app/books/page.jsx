import BooksCard from "@/components/BooksCard";

/**
 * 
 * cache:  no-store -> It will fetch the data on every request, and it will not cache the data. SSR-(Server Side Rendering).
 * cache: force-cache -> It will cache the data, and it will not fetch the data on evry request. SSG-(Static Site Generation).
 * revalidate: 20 -> It will cache the data for 20 seconds, and it will fetch the data after 20 seconds. ISR-(Incremental Static Regeneration);
 * 
 */

const BooksPage = async () => {

  const res = await fetch ("http://localhost:5000/books", {next: {revalidate: 10}});
  const books = await res.json();
  return (
    <div className="max-w-7xl mx-auto mt-8">
      <h2 className="text-2xl font-semibold mb-6">Books:{books.length}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-10 bg-gray-100 rounded-xl">
        {
         books?.map((book) => (
           <BooksCard key={book.id} book={book} />
         ))
        }

      </div>
    </div>
  );
};

export default BooksPage;