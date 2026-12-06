import Link from "next/link";
import { formatDate, getBlogPosts } from "app/lib/posts";


export const metadata = {
  title: "Blog",
  description: "Ivan Goncharov",
};

export default function BlogPosts() {
  let allBlogs = getBlogPosts();

  return (
    <section>
      <h1 className="mb-8 text-2xl font-medium tracking-tight">Пишу о коде и технологиях</h1>

    <div className="pb-24 prose prose-neutral dark:prose-invert ">
<p>
    <p>      
    Публикую статьи в большей степени для себя и подручного использования.<br/>
    Не претендую на уникальность или истинность и кое-где могут быть ошибки! <br/>
    Если вы нашли ошибку, 
    или же хотите что то добавить,<br/> 
    сообщите пожалуйста на: telepop.iv@gmail.com
    </p>
    <pre>
      <p className="text-sm font-mono">
        Мне нравится Computer Sciense, для меня это офигенно интересное увлечение. <br/>
        И я очень много смотрю чужого кода, впитываю лучшее. <br/>
        В общем не будьте строго ко мне...<br/>
        Я "lammer" среди  "Guru" , "Ninja" среди "lamer's" )) <br/>
        Незаметно скрылся...
      </p>
    </pre>
</p>
    </div>
      <div>
        {allBlogs
          .sort((a, b) => {
            if (
              new Date(a.metadata.publishedAt) >
              new Date(b.metadata.publishedAt)
            ) {
              return -1;
            }
            return 1;
          })
          .map((post) => (
            <Link
              key={post.slug}
              className="flex flex-col space-y-1 mb-4 transition-opacity duration-200 hover:opacity-80"
              href={`/blog/${post.slug}`}
            >
              <div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-1 sm:space-y-0 sm:space-x-2">
                <p className="text-black text-lg not-italic hover:italic dark:text-white tracking-tight">
                  {post.metadata.title}
                </p>
                <p className="text-neutral-600 dark:text-neutral-400 tabular-nums text-sm">
                  {formatDate(post.metadata.publishedAt, false)}
                </p>
              </div>
            </Link>
          ))}
      </div>
    </section>
  );
}
