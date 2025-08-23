"use client";
export default function Home() {
  return (
    <div>
      <form className="flex flex-col p-10" action="" onSubmit={() => {}}>
        <h1 className="text-3xl font-sans">PDF to Response POC</h1>
        <br />
        <input
          type="file"
          className="w-2xl bg-gray-100 text-black p-2"
          onChange={() => {}}
        />
        <input
          type="text"
          className="p-2 bg-white h-20 text-black mt-10 w-2xl align"
          onChange={() => {}}
          placeholder="Enter your Query"
        />
        <input
          type="submit"
          className="w-[120px] mt-10 bg-gray-600 h-[40px] rounded-[8px]"
        />
      </form>
    </div>
  );
}
