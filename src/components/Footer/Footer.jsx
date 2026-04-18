import React from "react";
import Logo from "../../assets/website/footer-logo.png";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
  FaMobile,
} from "react-icons/fa6";
const Footer = () => {
  return (
    <>
      <div className=" text-gray-700 bg-gray-200 dark:bg-background">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid md:grid-cols-3 py-5">
            <div className="py-8 px-4">
              <div>
                <a href="#" className="flex items-center gap-2">
                  <img className="w-35" src={Logo} alt="cravingPlaza" />
                </a>
              </div>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Aspernatur voluptate eum illum minus officiis
              </p>
              <br />
              <div className="flex items-center gap-3">
                <FaLocationArrow />
                <p>Kolkata, West Bengal</p>
              </div>
              <div className="flex items-center gap-3 mt-3">
                <FaMobile />
                <p>+91 9748283309</p>
              </div>
              {/* social handles */}
              <div>
                <div className="flex items-centergap-3 mt-6">
                  <a href="#">
                    <FaInstagram className="text-3xl" />
                  </a>
                  <a href="#">
                    <FaFacebook className="text-3xl" />
                  </a>
                  <a href="#">
                    <FaLinkedin className="text-3xl" />
                  </a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 col-span-2 md:pl-10">
              <div>
                <div className="py-10 px-4">
                  <h1 className="text-3xl font-bold text-justify sm:text-left mb-3">
                    Important Links
                  </h1>
                  <ul className="flex flex-col gap-3">
                    <li>Home</li>
                    <li>About</li>
                    <li>Services</li>
                    <li>Login</li>
                  </ul>
                </div>
              </div>

              <div>
                <div className="py-10 px-4">
                  <h1 className="text-3xl font-bold text-justify sm:text-left mb-3">
                    Important Links
                  </h1>
                  <ul className="flex flex-col gap-3">
                    <li>Home</li>
                    <li>About</li>
                    <li>Services</li>
                    <li>Login</li>
                  </ul>
                </div>
              </div>
              <div>
                <div className="py-10 px-4">
                  <h1 className="text-3xl font-bold text-justify sm:text-left mb-3">
                    Important Links
                  </h1>
                  <ul className="flex flex-col gap-3">
                    <li>Home</li>
                    <li>About</li>
                    <li>Services</li>
                    <li>Login</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center py-10 border-t-2 border-gray-300/50">
            © {new Date().getFullYear()} Choice Zone. All rights reserved ||
            Made with ❤️ by Raju.
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
