import { getLatestPosts } from "@/lib/blog";
import HomePage from "./HomePage";

export default function Home() {
  const latestPosts = getLatestPosts(3);
  return <HomePage latestPosts={latestPosts} />;
}
