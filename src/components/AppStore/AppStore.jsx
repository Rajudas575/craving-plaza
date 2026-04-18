import React from "react";
import playStoreImg from "../../assets/website/play_store.png";
import AppStoreImg from "../../assets/website/play_ios.png";
import GIF from "../../assets/website/mobile_bike.gif";

const AppStore = () => {
  return (
    <>
      <div className="bg-gray-200 dark:bg-gray-800 py-10 ">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4">
            <div
              data-aos="zome-out"
              data-aos-duration="300"
              className="space-y-8 max-w-xl mx-auto">
              <div data-aos="fade-up" data-aos-duration="300" className="p-5">
                <h1 className="text-2xl text-center sm:text-left sm:text-4xl font-semibold text-gray-700 dark:text-gray-300">
                  Caving Plaza is Available for Android and IOS
                </h1>
              </div>
              <div className="flex flex-col gap-2 justify-center sm:justify-start items-center">
                <a href="#">
                  <img
                    src={playStoreImg}
                    alt="Playstore"
                    className="max-w-[150px] sm-max-w-[120px] md:max-w-[200px]"
                  />
                </a>
                <a href="#">
                  <img
                    src={AppStoreImg}
                    alt="Playstore"
                    className="max-w-[150px] sm-max-w-[120px] md:max-w-[200px]"
                  />
                </a>
              </div>
            </div>
            <div data-aos="zoom-in" data-aos-duration="300">
              <img src={GIF} alt="gif" className="max-w-[300px] mx-auto" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AppStore;
