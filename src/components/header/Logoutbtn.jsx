import { useDispatch } from "react-redux";
import authService from "../../appwrite/auth";
import { logout } from "../../store/authSlice";
import { setPosts } from "../../store/postSlice";

function LogoutBtn() {
  const dispatch = useDispatch();

  const logoutHandler = () => {
    authService
      .logout()
      .then(() => {
        dispatch(logout());
        dispatch(setPosts([]));
      })
      .catch((error) => console.log("Logout failed", error));
  };

  return (
    <button
      onClick={logoutHandler}
      className="ml-2 rounded-full border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition duration-200 hover:bg-red-50"
    >
      Logout
    </button>
  );
}

export default LogoutBtn;
