import { FaCartShopping } from "react-icons/fa6";
import Logo from "../../assets/website/footer-logo.png";
import ThemeToggle from "../ThemToggle";

const Navbar = ({ dark, setDark }) => {
  return (
    <div className="shadow-md bg-background text-text transition duration-200">
      <div className="container py-3 sm:py-0">
        <div className="flex justify-between items-center">
          <div>
            <a
              href="#"
              className="flex items-center gap-2 text-2xl sm:text-3xl">
              <img className="w-35 lg:pl-10" src={Logo} alt="cravingPlaza" />
            </a>
          </div>
          <div className="flex items-center gap-4">
            <div>
              <ThemeToggle dark={dark} setDark={setDark} />
            </div>
            <ul className="hidden sm:flex gap-4">
              <li>
                <a
                  href="#"
                  className="inline-block py-4 px-4 hover:text-primary">
                  Home
                </a>{" "}
              </li>
              <li>
                <a
                  href="#"
                  className="inline-block py-4 px-4 hover:text-primary">
                  About
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="inline-block py-4 px-4 hover:text-primary">
                  Contact
                </a>
              </li>
            </ul>
            <button
              className="bg-linear-to-r from-primary to-secondary
             text-white px-4 py-1 rounded-full hover:scale-105 duration-300 flex items-center gap-2">
              Order
              <FaCartShopping className="text-xl text-white drop-shadow-sm cursor-pointer" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
