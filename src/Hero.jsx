function Hero() {
  return (
    <div className="flex flex-col w-full justify-center items-center text-center gap-5 pt-40 pb-40">
      <div>CreateForFast</div>
      <div className="text-6xl text-green-900 font-bold">
        One tool to manage <br />
        contracts and your team
      </div>
      <div>
        Clause helps legal teamwork faster, smarter and more efficiently,
        delivering the <br />
        best outcomes for your clients.
      </div>
      <div className="flex justify-center items-center gap-5">
        <button className="bg-green-900  text-white border rounded-xl px-4 py-2">
          Start for free
        </button>
        <button className="border rounded-xl px-4 py-2">Get a demo</button>
      </div>
    </div>
  );
}

export default Hero;
