import { useState } from "react";
import Header from "./components/Header";
import Result from "./components/Result";
import UserInput from "./components/UserInput";

function App() {
    const [userInput, setUserInput] = useState({
      initialInvestment: 1000,
      annualInvestment: 1000,
      expectedReturn: 5,
      duration: 10,
    });

    const handleChange = (inputIdentifier, userInputValue) => {
      setUserInput((prev) => {
        return {
          ...prev,
          [inputIdentifier]: +userInputValue,
        };
      });
    };

    return (
      <>
        <Header />
        <UserInput userInput={userInput} onChangeInput={handleChange} />
        <Result input={userInput}/>
      </>
    );
  };
export default App;
