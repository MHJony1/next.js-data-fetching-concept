
export const generateStaticParams = async () => {
  const res = await fetch("http://localhost:5000/books");
  const books = await res.json();
  
  return books.slice(0,2).map((book) => ({bookId: book.id.toString()}));
}


const BookDetailsPage = async ({params}) => {
  const {bookId} = await params;

  const res = await fetch(`http://localhost:5000/books/${bookId}`);
  const {title, author, category, description} = await res.json();
  return (
    <div className="max-w-7xl mx-auto mt-8">
      <h2 className="text-2xl font-semibold mb-6">Books Details: {bookId}</h2>
      <div className="bg-gray-200 p-5 rounded-xl space-y-3">
        <h3 className="text-black font-semibold text-md">Title: <span className="text-blue-500">{title}</span> </h3>
        <p className="text-black font-semibold text-md">Author: <span className="text-blue-500">{author}</span> </p>
        <p className="text-black font-semibold text-md">Category: <span className="text-blue-500">{category}</span></p>
        <p className="text-black font-semibold text-md">Description: <span className="text-blue-500">{description}</span></p>
      </div>
    </div>
  );
};

export default BookDetailsPage;