import Image from "next/image";

export function Footer() {
  return (
    <footer className="relative w-full">
      {/* Responsive-height wrapper; actual heights controlled by style jsx below */}
      <div className="footer-bg-wrapper relative w-full overflow-hidden">
        {/* Background image (fill) */}
        <Image
          src="/footer-bg-e4b3ddb4.jpg" // sửa tên file nếu cần
          alt="footer background"
          fill
          className="footer-bg object-cover"
          priority
        />

        {/* Nội dung phủ lên ảnh */}
        <div className=" absolute inset-0 z-10 px-6 py-10">
          {/* Container giới hạn chiều ngang */}
          <div className="max-w-7xl mx-auto h-full flex flex-col items-center justify-center text-center space-y-8">
            
            {/* --- Phần trên: logo + title --- */}
            <div className="footer-icon flex items-center justify-center gap-3">
              <Image
                src="/tmovie-55621206.png"
                alt="theMovies logo"
                width={35}
                height={35}
                className="inline-block"
              />
              <h1 className="text-3xl font-semibold text-white drop-shadow-lg hover:text-red-600">
                theMovies
              </h1>
            </div>

            {/* --- Các lists --- */}
            <div className=" w-250 ml-30">
              <div className="footer-content grid grid-cols-1 sm:grid-cols-3 gap-6">
                <ul className="text-white/95 space-y-2 ">
                  <li className="hover:text-red-600 transition-colors duration-200 cursor-pointer">Home</li>
                  <li className="hover:text-red-600 transition-colors duration-200 cursor-pointer">Contact us</li>
                  <li className="hover:text-red-600 transition-colors duration-200 cursor-pointer">Term of services</li>
                  <li className="hover:text-red-600 transition-colors duration-200 cursor-pointer">About us</li>
                </ul>

                <ul className="text-white/95 space-y-2 ">
                  <li className="hover:text-red-600 transition-colors duration-200 cursor-pointer">Live</li>
                  <li className="hover:text-red-600 transition-colors duration-200 cursor-pointer">FAQ</li>
                  <li className="hover:text-red-600 transition-colors duration-200 cursor-pointer">Premium</li>
                </ul>

                <ul className="text-white/95 space-y-2 ">
                  <li className="hover:text-red-600 transition-colors duration-200 cursor-pointer">You must watch</li>
                  <li className="hover:text-red-600 transition-colors duration-200 cursor-pointer">Recent Release</li>
                  <li className="hover:text-red-600 transition-colors duration-200 cursor-pointer">Top IMDB</li>
                  <li className="hover:text-red-600 transition-colors duration-200 cursor-pointer">Privacy Policy</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
