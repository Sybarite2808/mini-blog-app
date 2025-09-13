// components/PostCard.js
import Link from "next/link";

export default function PostCard({ post }) {
  return (
    <Link href={`/blog/${post.id}`} className="block p-4 border rounded hover:shadow-md transition">
      <h3 className="text-xl font-semibold">{post.title}</h3>
      <p className="text-gray-600 mt-2">{post.excerpt}</p>
    </Link>
  );
}
