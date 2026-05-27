import { Link } from "react-router";
import Input from "../componentes/Input/Input";
import { useState } from "react";
import Button from "../componentes/Button/Button";

const Login = () => {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log(email);
    console.log(senha);
  }
  return (
    <form
      className="flex min-h-dvh items-center justify-center px-4 py-6"
      onSubmit={onSubmit}
    >
      <div className="flex w-full max-w-[350px] flex-col items-center justify-center gap-2">
        <Link to="/">
          <img
            src="./logo2.png"
            alt="logo"
            className="mt-5 w-full max-w-[300px]"
          />
        </Link>
        <Input
          placeholder="E-mail"
          type="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          placeholder="Senha"
          type="password"
          onChange={(e) => setSenha(e.target.value)}
        />
        <Link to="/login" className="w-full">
          <Button titulo="Login" cor="branco" />
        </Link>
        <Link to="/cadastro" className="w-full">
          <Button titulo="Cadastrar nova conta" cor="padrao" />
        </Link>
      </div>
    </form>
  );
};

export default Login;
