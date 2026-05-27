const Input = (props: React.InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <input
      {...props}
      className="text-md w-full rounded-md bg-white px-2 py-[09px] text-[#23221d] placeholder-amber-600 outline-none"
    />
  );
};

export default Input;
