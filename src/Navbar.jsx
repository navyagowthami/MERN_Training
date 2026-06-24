import { Cog } from "lucide-react";
function Navbar() {
  return (
    <>
      <div className="flex justify-between p-4">
        <div className="flex justify-between items-center gap-5">
          <div>
            <Cog />
          </div>
          <div className="text-2xl">Clause</div>
          <div>Solutions</div>
          <div>Customers</div>
          <div>Pricing</div>
        </div>
        <div className="flex gap-5 items-center">
          <button className="border rounded-xl px-4 py-2">Login</button>
          <button className="bg-green-900  text-white border rounded-xl px-4 py-2">
            Start Now
          </button>
        </div>
      </div>
    </>
  );
}

export default Navbar;
