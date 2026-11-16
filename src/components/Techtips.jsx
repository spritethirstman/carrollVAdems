export function Techtips() {
  const hottips = [
    "Press Tab to go to the next field. Shift + Tab reverts to the previous field.",
    "Scroll sideways by holding Shift when you scroll.",
    "'Ctrl + C' copies the highlighted selection to the clipboard, 'Ctrl + V pastes it at the cursor.",
    "Make a mistake? Try Undo, Ctrl + Z.",
    "Strange computer problem? Try restarting the app/device. Be sure to save first if you can.",
    "Don't know how to do something? There's probably a YouTube tutorial.",
    "Ctrl + A quickly selects everything on the document/page."
  ];

  function ArrayRandomizer(number) {
    const coeff = Math.random();

    if (typeof number === "num" || typeof number === "object") {
      if (typeof number !== "num") {
        const length = number.length;
        return Math.floor(length * coeff);
      } else {
        return Math.floor(coeff * number);
      }
    } else return console.log(`Look at ArrayRandomizer, ${file}`);
  }

  return (
    <>
      <div>
        <p className="text-center text-2xl">Tech Tips</p>
        <h2 className="mt-2 text-center">{hottips[ArrayRandomizer(hottips)]}</h2>
      </div>
    </>
  );
}
