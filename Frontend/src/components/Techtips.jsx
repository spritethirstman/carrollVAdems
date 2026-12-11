import { useEffect, useState } from "react";

const hottips = [
  "Press Tab to go to the next field. Shift + Tab reverts to the previous field.",
  "Scroll sideways by holding Shift when you scroll.",
  "'Ctrl + C' copies the highlighted selection to the clipboard, 'Ctrl + V' pastes it at the cursor.",
  "Make a mistake? Try Undo, Ctrl + Z.",
  "Strange computer problem? Try restarting the app/device. Be sure to save first if you can.",
  "Don't know how to do something? There's probably a YouTube tutorial.",
  "Ctrl + A quickly selects everything on the document/page."
];

function ArrayRandomizer(number) {
  const coeff = Math.random();
  const length = number.length;

  return Math.floor(length * coeff);
}

export function Techtips() {
  const [tipIndex, setTipIndex] = useState(() => ArrayRandomizer(hottips));

  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex(ArrayRandomizer(hottips));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div>
        <p className="text-center text-2xl">Tech Tips</p>
        <h2 className="mt-2 text-center">{hottips[tipIndex]}</h2>
      </div>
    </>
  );
}
