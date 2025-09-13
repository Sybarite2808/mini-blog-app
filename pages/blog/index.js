// pages/blog/index.js
import { posts } from "../../lib/posts";
import PostCard from "../../components/PostCard";

export default function BlogIndex({ postsList }) {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Blog</h1>
      <div className="grid gap-4">
        {postsList.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
    </div>
  );
}

export async function getStaticProps() {
  return { props: { postsList: posts } };
}
