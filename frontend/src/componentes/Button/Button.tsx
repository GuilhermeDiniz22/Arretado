type ButtonType = {
  titulo: string;
  cor?: "padrao" | "branco";
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({ titulo, cor = "padrao", ...props }: ButtonType) => {
  const ButtonCor = () => {
    if (cor === "padrao") {
      return "w-full cursor-pointer rounded-md border-[#df2518] border-2 bg-[#df2518] py-2 text-sm font-bold text-white";
    } else if (cor === "branco") {
      return "w-full cursor-pointer rounded-md border-[#df2518] border-2 bg-[#fefefe] py-2 text-sm font-bold text-[#f01633]";
    }
  };

  return (
    <button {...props} className={ButtonCor()}>
      {titulo}
    </button>
  );
};

export default Button;
