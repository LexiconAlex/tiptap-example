import { getArticles } from "../actions/article";

export default async function Page() {
  const articles = await getArticles();
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto ">
        {articles.length === 0 ? (
          <p>No articles yet</p>
        ) : (
          articles.map((article) => (
            <div
              key={article.id}
              className="py-6 prose prose-sm sm:prose-base lg:prose-lg xl:prose-2xl m-5 focus:outline-none"
            >
              <h1>{article.title}</h1>
              <div dangerouslySetInnerHTML={{ __html: article.content }} />
              <p>Updated at: {article.updatedAt.toLocaleString()}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
