import { Link } from "react-router";
import Input from "../componentes/Input/Input";
import { useState } from "react";
import Button from "../componentes/Button/Button";

const Cadastro = () => {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmeSenha, setConfirmeSenha] = useState("");
  const [cep, setCep] = useState("");

  function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log({ nome, email, senha, confirmeSenha, cep });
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

        <Input placeholder="Nome" onChange={(e) => setNome(e.target.value)} />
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
        <Input
          placeholder="Confirme sua Senha"
          type="password"
          onChange={(e) => setConfirmeSenha(e.target.value)}
        />
        <Input
          placeholder="CEP"
          type="text"
          onChange={(e) => setCep(e.target.value)}
        />

        <Button cor="padrao" titulo="Cadastrar" />
        <Link to="/login" className="w-full">
          <Button cor="branco" titulo="Já tenho uma conta" />
        </Link>
      </div>
    </form>
  );
};

export default Cadastro;
