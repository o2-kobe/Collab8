import Link from "next/link";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center w-full py-3 bg-black text-white">
      <div>
        <Link href="/" className="font-bold text-2xl px-2">
          Collabr8
        </Link>
      </div>
      <div className="flex gap-3 items-center">
        <Link
          className="py-2 px-3 bg-white rounded-md text-black font-semibold mr-2"
          href="/auth/signup"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
};
export default Navbar;
