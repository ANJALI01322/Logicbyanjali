import Monogram from "./Monogram";

export default function Logo() {
  return (
    <div className="flex items-center gap-4">
      <Monogram size={48} />

      <div>
        <h2 className="text-lg font-semibold text-white">
          LogicByAnjali
        </h2>

        <p className="text-sm text-gray-400">
          Software with Purpose
        </p>
      </div>
    </div>
  );
}