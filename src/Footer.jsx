import { RotateCcw } from "lucide-react";
import { SquareSquare } from "lucide-react";
import { Droplets } from "lucide-react";

function Footer() {
  return (
    <>
      <div className="flex justify-between p-4 pt-18">
        <div className="text-green-900">
          More than 100+ <br />
          companies partner
        </div>
        <div className="text-gray-500">HubSpot</div>
        <div className="flex justify-between text-gray-500">
          <Droplets />
          Dropbox
        </div>
        <div className="flex justify-between text-gray-500">
          <SquareSquare />
          Square
        </div>
        <div className="text-gray-500">Intercom</div>
        <div className="flex justify-between text-gray-500">
          <RotateCcw />
          grammarly
        </div>
      </div>
    </>
  );
}

export default Footer;
