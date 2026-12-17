import "./App.css";

function HomePage() {
  return (
    <>
      <h1 className="text-red-500 text-2xl sm:text-yellow-500 md:text-blue-500 md:text-4xl lg:text-red-800">
        Hello
      </h1>
      <h2 className="bg-red-500 pl-5 pt-5 pr-5 pb-10 m-10">Hello</h2>

      {/* Grid */}
      {/* grid row 3 kenapa? */}
      <div className="grid grid-cols-1 grid-rows-3 gap-5 md:grid-cols-3 lg:grid-cols-5">
        <div className="bg-red-300">1</div>
        <div className="bg-red-300">2</div>
        <div className="bg-red-300">3</div>
        <div className="bg-red-300">4</div>
        <div className="bg-red-300">5</div>
      </div>

      {/* Flexbox */}
      <div className="flex justify-end items-center">
        <h1 className="text-[240px] text-[#AA87AF]">Hello World</h1>
      </div>
      {/* daisyUI bisa dicustom tailwind css */}
      <details className="dropdown">
        <summary className="btn m-1">open or close</summary>
        <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
          <li>
            <a>Bagus</a>
          </li>
          <li>
            <a>Zeta</a>
          </li>
        </ul>
      </details>
      <label className="flex cursor-pointer gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="5" />
          <path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
        </svg>
        <input
          type="checkbox"
          value="synthwave"
          className="toggle theme-controller"
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      </label>
      <input type="file" className="file-input file-input-error" />
      <button className="btn btn-soft btn-error">Error</button>
      <button className="btn bg-yellow-300 hover:bg-yellow-500">Error</button>
    </>
  );
}

export default HomePage;
