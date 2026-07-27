import { CreditCard } from "lucide-react";

export default function VirtualCard() {
  return (
    <div className="max-w-md rounded-3xl bg-gradient-to-r from-sky-700 to-indigo-900 p-6 text-white shadow-xl">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">
          American Express
        </h3>

        <CreditCard size={28} />
      </div>

      <p className="mt-10 text-3xl tracking-widest font-bold">
        **** **** **** 4821
      </p>

      <div className="flex justify-between mt-10">

        <div>
          <p className="text-xs opacity-80">
            VALID THRU
          </p>

          <p>09/31</p>
        </div>

        <div>
          <p className="text-xs opacity-80">
            STATUS
          </p>

          <p className="font-semibold">
            ACTIVE
          </p>
        </div>

      </div>
    </div>
  );
}