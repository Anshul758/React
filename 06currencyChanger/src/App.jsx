import {useState} from 'react';
import useCurrencyInfo from './hooks/useCurrencyInfo'
import InputBox from './components/InputBox'
import './App.css'

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  const swap = () =>{
    setTo(from);
    setFrom(to);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  };

  const convert = () => {
    setConvertedAmount(amount*currencyInfo[to]);
  };

  return (
        <div
            className="w-full h-screen flex justify-around items-center px-16 bg-cover bg-no-repeat"
            style={{
                backgroundImage: `url('https://i.pinimg.com/1200x/f1/30/02/f1300267a572d0f9269b3f443fe33c62.jpg')`,
            }}
        >
            <div className="flex-shrink-0">
              <img className="rounded-xl max-w-xs md:max-w-sm lg:max-w-md" src="data:image/jpeg;base64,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"></img>            
            </div>
            <div className="border border-gray-600 rounded-lg p-6 backdrop-blur-md bg-white/30 max-w-sm w-full">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            convert();
                        }}
                    >
                        <div className="w-full mb-1">
                            <InputBox
                                label="From"
                                amount={amount}
                                onAmountChange={(amount)=>setAmount(amount)}
                                currencyOptions={options}
                                selectedCurrency={from}
                                onCurrencyChange={(currency)=>setFrom(currency)}
                            />
                        </div>
                        <div className="relative w-full h-0.5">
                            <button
                                type="button"
                                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                                onClick={swap}
                            >
                                swap
                            </button>
                        </div>
                        <div className="w-full mt-1 mb-4">
                            <InputBox
                                label="To"
                                amount={convertedAmount}
                                currencyOptions={options}
                                selectedCurrency={to}
                                onCurrencyChange={(currency)=>setTo(currency)}
                                amountDisable
                            />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
                            Convert 
                        </button>
                    </form>
              </div>
        </div>
  );
}

export default App
