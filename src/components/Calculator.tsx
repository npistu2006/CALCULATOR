import { useEffect, useRef, useState } from "react"


const Calculator: React.FC = () => {
    const [n1, setN1] = useState<number | string>("");
    const [n2, setN2] = useState<number | string>("");
    const [op, setOp] = useState<string>("");
    const [result, setResult] = useState<number | string | null>("");

    const n1Ref = useRef<HTMLInputElement | null>(null)
    const n2Ref = useRef<HTMLInputElement | null>(null)
    const opRef = useRef<HTMLSelectElement | null>(null) 
    
    useEffect(() => {
        n1Ref.current?.focus();
    },[result])

    const handleSubmit = (event:React.FormEvent) =>{
        event.preventDefault(); // A request funkciót tiltjuk.
        if(n1 === ""){
            alert('Pls add meg n1');
            n1Ref.current?.focus();
            return;
        }
        if(n2 === ""){
            alert('Pls add meg n2');
            n2Ref.current?.focus();
            return;
        }
        if(op === ""){
            alert('Pls add meg op')
            opRef.current?.focus();
            return;
        }
        let calcResult;
        const num1 = Number(n1)
        const num2 = Number(n2)
        switch (op){
            case "+":
                calcResult = num1 + num2;
                break;
            case "-":
                calcResult = num1 - num2
                break;
            case "*":
                calcResult = num1 * num2;
                break;
            case "/":
                calcResult = num2 === 0 ? null : num1 / num2
                break;
            default:
                calcResult = null
                break;
        }
        setResult(calcResult)
    }
    const handleReset = () =>{
        setN1("");
        setN2("");
        setOp("");
        setResult("");
    }

  return (
    <>
        <form 
        className='w-[60vw] flex flex-col gap-5 items-center'
        onSubmit={handleSubmit}>
            <article>
                    <input ref={n1Ref}
                    type="number" 
                    placeholder="Első szám" 
                    className="text-2xl text-center p-1"
                    onChange={event => setN1(event.target.value === "" ? "" : Number(event.target.value))} value={n1}/> {/*TODO*/}
                <select 
                ref={opRef}
                className="text-2xl text-center p-1"
                onChange={event => setOp(event.target.value)} value={op}>
                    <option value="">Művelet</option>
                    <option value="*">*</option>
                    <option value="/">/</option>
                    <option value="+">+</option>
                    <option value="-">-</option>
                </select>
                <input 
                ref={n2Ref}
                type="number" 
                placeholder="Második szám" 
                className="text-2xl text-center p-1"
                onChange={event => setN2(event.target.value === "" ? "" : Number(event.target.value))} value={n2}/>
                <input 
                type="number" 
                placeholder="Eredmény" 
                readOnly 
                className="text-2xl text-center p-1"
                value={result === null ? "" : result}/>
            </article>
            <div className="buttons flex justify-around gap-100 w-full">
                <button 
                type="submit"
                className="px-1 py-1 rounded-lg bg-blue-600 text-lg hover:bg-blue-500 shadow-md shadow-black w-full">
                    Számolás
                </button>
                <button 
                type="submit"
                className="px-1 py-1 rounded-lg bg-fuchsia-500 text-lg hover:bg-fuchsia-400 shadow-md shadow-black w-full"
                onClick={handleReset}>
                    Törlés
                </button>
            </div>
        </form>
            
        
    </>
  )
}

export default Calculator