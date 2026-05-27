import { Link } from "react-router";

const Header = () => {
  return (
    <div className="bg-black/20 backdrop-blur-sm">
      <div className="mx-auto flex w-full items-center justify-between p-2 md:w-[737px] md:p-0">
        <img src="/logo2.png" alt="" className="w-[200px]" />
        <Link to="/login">
          <div className="flex h-[35px] w-[130px] cursor-pointer items-center justify-center rounded-sm bg-[#f4efef]">
            Logar
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Header;
