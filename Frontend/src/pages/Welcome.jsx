import { Header } from "../components/Header";
import { WelcomeDiv } from "../storage/Strings";

export function Welcome() {
  return (
    <>
      <Header />
      <div className={WelcomeDiv}>
        <p className="col-start-2">something</p>
      </div>
    </>
  );
}
