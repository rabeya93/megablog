import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import parse from "html-react-parser";
import { Button, Container } from "../components";
import appwriteService from "../appwrite/config";
import { removePost } from "../store/postSlice";
import { useDispatch } from "react-redux";

export default function Post() {
  const dispatch = useDispatch();
  const [post, setPost] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  const isAuthor = post && userData ? post.userId === userData.$id : false;

  useEffect(() => {
    if (slug) {
      appwriteService
        .getPost(slug)
        .then((post) => {
          if (post) setPost(post);
          else navigate("/");
        })
        .catch(() => navigate("/"));
    } else {
      navigate("/");
    }
  }, [slug, navigate]);

  const deletePost = () => {
    appwriteService.deletePost(post.$id).then((status) => {
      if (status) {
        appwriteService.deleteFile(post.featuredImage);
        dispatch(removePost(post.$id));
        navigate("/");
      }
    });
  };
  const imageUrl = post
    ? appwriteService.getFilePreview(post.featuredImage)
    : "";

  return post ? (
    <div className="py-10">
      <Container>
        <article className="mx-auto max-w-3xl">
          <Link
            to="/"
            className="mb-4 inline-block text-sm font-medium text-slate-500 transition hover:text-indigo-600"
          >
            &larr; Back to posts
          </Link>

          <div className="relative flex justify-center overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
            {/* Layer 1: blurred copy that fills the empty sides */}
            <img
              src={imageUrl}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
            />

            {/* Layer 2: the real image, fully visible */}
            <img
              src={imageUrl}
              alt={post.title}
              className="relative max-h-128 w-auto max-w-full object-contain"
            />

            {isAuthor && (
              <div className="absolute right-4 top-4 z-10 flex gap-2">
                <Link to={`/edit-post/${post.$id}`}>
                  <Button bgColor="bg-white" textColor="text-slate-800">
                    Edit
                  </Button>
                </Link>
                <Button bgColor="bg-red-500" onClick={deletePost}>
                  Delete
                </Button>
              </div>
            )}
          </div>

          <h1 className="mt-8 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {new Date(post.$createdAt).toLocaleDateString(undefined, {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>

          <div className="browser-css mt-6">{parse(post.content)}</div>
        </article>
      </Container>
    </div>
  ) : null;
}
