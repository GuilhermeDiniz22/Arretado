import { Link } from "react-router";

const Home = () => {
  return (
    <div>
      <Link to="/login">Login</Link>
      <Link to="/cadastro">Cadastro</Link>
    </div>
  );
};

export default Home;
