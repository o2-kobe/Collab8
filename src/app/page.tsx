import { DotPattern } from "@/components/magicui/dot-pattern";
import Navbar from "@/app/(components)/Navbar";

export default function Home() {
  return (
    <div>
      <div className="relative h-screen w-screen overflow-hidden">
        <Navbar />
        <DotPattern glow />
        <div className="text-center">
          <h3 className="mt-[10%] font-bold text-white text-6xl">
            The To-Do App for Few
          </h3>
          <p className="px-20 text-lg text-gray-300 my-4">
            Tired of &quot;who&apos;s doing what?&quot; texts? Collabr8 keeps
            your plans with friends, housemates, or colleagues organized in one
            place. See updates in real-time and know exactly what&apos;s getting
            done.
          </p>
          <button className="px-3 py-3 cursor-pointer font-semibold bg-white text-black rounded-md text-center">
            Get started for free
          </button>
        </div>
      </div>
    </div>
  );
}
