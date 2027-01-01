import { useEffect, useRef, useState } from "react";
import flyer from "../assets/new-year-2027.jpg";

export default function NewYearWelcome() {
  const dialogRef = useRef(null);
  const [showWelcome] = useState(() => {
    if (import.meta.env.DEV && new URLSearchParams(window.location.search).get("preview") === "new-year") {
      return true;
    }
    // Ghana observes UTC year-round. Check once per visit.
    const now = Date.now();
    return now >= Date.UTC(2027, 0, 1) && now < Date.UTC(2027, 1, 1);
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  if (!showWelcome) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-label="Happy New Year 2027 from TT Daniel"
      className="m-auto w-fit max-w-none max-h-none overflow-hidden rounded-2xl bg-[#040e28] p-0 text-white ring-1 ring-[#edcb83]/70 backdrop:bg-black/80"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <img
        src={flyer}
        width="1280"
        height="1600"
        className="block h-auto w-[min(92vw,68dvh,36rem)]"
        alt="Happy New Year 2027! God is still making people! With God and a good financial plan, you will truly possess 2027. Helping put people into better financial position in 2027. Ask how. TT Daniel."
        onError={() => dialogRef.current.close()}
      />
      <form method="dialog">
        <button className="block h-12 w-full bg-[#f1d49e] text-sm font-bold text-[#040e28] hover:bg-[#ffe9be] focus-visible:outline-offset-[-4px]">
          Continue to website
        </button>
      </form>
    </dialog>
  );
}
