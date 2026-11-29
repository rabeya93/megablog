import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Container, PostCard } from "../components";
import appwriteService from "../appwrite/config";
import { setPosts } from "../store/postSlice";

function AllPosts() {
  const dispatch = useDispatch();
  const posts = useSelector((state) => state.post.posts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    appwriteService
      .getPosts()
      .then((res) => dispatch(setPosts(res ? res.documents : [])))
      .catch((error) => {
        console.log("Failed to load posts", error);
        dispatch(setPosts([]));
      })
      .finally(() => setLoading(false));
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
      </div>
    );
  }

  return (
    <div className="w-full py-10">
      <Container>
        <h1 className="mb-6 text-2xl font-bold text-slate-800">All posts</h1>

        {posts.length === 0 ? (
          <div className="mx-auto max-w-md rounded-3xl border border-dashed border-slate-300 bg-white px-8 py-14 text-center">
            <h2 className="text-xl font-bold text-slate-800">
              No posts right now
            </h2>
            <p className="mt-2 text-slate-500">Want to create one?</p>
            <Link
              to="/add-post"
              className="mt-6 inline-block rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 font-medium text-white shadow-md shadow-indigo-500/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            >
              Create a post
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {posts.map((post) => (
              <PostCard key={post.$id} {...post} />
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}

export default AllPosts;
