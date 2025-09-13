// pages/blog/[id].js
import { posts } from "../../lib/posts";

export default function PostPage({ post }) {
  return (
    <div>
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p className="mt-4 text-gray-700">{post.content}</p>
    </div>
  );
}

export async function getServerSideProps(context) {
  const { id } = context.params;
  const numId = parseInt(id, 10);

  if (numId > 5) {
    throw new Error("Requested post id is out of allowed range.");
  }

  const post = posts.find((p) => p.id === numId);

  if (!post) {
    return { notFound: true };
  }

  return { props: { post } };
}
