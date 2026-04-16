import { useRef, useState } from "react";

const App = () => {
  const [otpValue, setOtpValue] = useState(Array(6).fill(""));

  const inputRefs = useRef([]);

  const handleChangeOTPValue = (e, index) => {

    //Extract value inside input box
    const value = e.target.value;

    //check only char and digit allowed 
    if (!/^[0-9]?$/.test(value)) return

    //Copy the original 
    const updatedBoxes = [...otpValue];

    //update specific index and set value only inside this
    updatedBoxes[index] = value;


    // 🔥 IMPORTANT: clear all values to the right when editing from middle
    for (let i = index + 1; i < updatedBoxes.length; i++) {
      updatedBoxes[i] = "";
    }

    //update original array
    setOtpValue(updatedBoxes);

    //moving forward
    if (value !== "" && index < otpValue.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }


  }

  const handleKeyDown = (event, index) => {
    if (event.key === "Backspace") {
      event.preventDefault();

      const updated = [...otpValue];

      // if current box has value → clear it
      if (event.target.value !== "") {
        updated[index] = "";
        setOtpValue(updated);
        inputRefs.current[index - 1]?.focus();
      }

      // if empty → move back and clear previous
      else if (index > 0) {
        updated[index - 1] = "";
        setOtpValue(updated);
        inputRefs.current[index - 1]?.focus();
      }
    }


    if (event.key === "ArrowRight") {
      inputRefs.current[index + 1]?.focus();
    }

    if (event.key === "ArrowLeft") {
      inputRefs.current[index - 1]?.focus();
    }
  }

  return (
    <div>

      <h1 className="text-2xl text-center my-8">OTP Input: React Interview Challenge</h1>
      <div className="max-w-4xl mx-auto flex items-center justify-center gap-4">
        {
          otpValue.map((digit, index) => {
            return <input
              type="text"
              value={digit}
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onChange={(event) => handleChangeOTPValue(event, index)}
              className="outline-1 focus-within:outline-4 focus-within:outline-blue-400 outline-black w-12 aspect-square text-2xl text-center"
            />
          })
        }
      </div>
    </div>
  )
}

export default App