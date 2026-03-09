import { useEffect, useRef, useState } from "react"

enum Operator{
    add='+',
    subtract='-',
    multiply='x',
    divide='÷',
}
export const useCalculator=()=>{

    const [formula, setFormula] = useState('0');
    const [number, setNumber] = useState('0');
    const [prevNumber, setPrevNumber] = useState('0');

    const lastOperation=useRef<Operator>();

  

    useEffect(() => {
        if(lastOperation.current){
            const firstFormulaPart = formula.split(' ').at(0)
            setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
        }else{
            setFormula(number)

        }
    
    }, [number])

    useEffect(() => {
        const subResult= calculateSubResult();
        //Todo: calcular subResultados
        setPrevNumber(`${subResult}`);
    }, [formula]);
    

    //borra
    const clean =()=>{
        setNumber('0');
        setPrevNumber('0');
        setFormula('0');

        lastOperation.current=undefined;
    }
    // cambio de signo 
    const toggleSing=()=>{

        if(number==='0') return;

        if(number.startsWith('-')){
            setNumber(number.slice(1));
        } else{
            setNumber('-'+number)
        }
    };

     //borrar
        const deleteLast=()=>{
            // si es "0", no hay nada que borrar
            if(number==='0') return;

            // sies negativo, trabajamos sin el signo para revisar el largo
            const esNegativo = number.startsWith('-');
            const numeroSinSigno=esNegativo ? number.slice(1) : number;

            // si queda 1 solo caracter, lo volvemos a 0

            if(numeroSinSigno.length<=1){
                setNumber('0');
                return;
            }

            // si no borramos el ultimo caracter

            const nuevoValor=number.slice(0,-1);

            //caso borde: si queda solo "-" despues de borrar. volvemos a  0
            if(nuevoValor==='-'){
                setNumber('0');
                return;
            }
            setNumber(nuevoValor);
        }

    const setLastNumber=()=>{
        calculateResult();
        //TODO:calculate result
        if(number.endsWith('.')){
            setPrevNumber(number.slice(0,-1))
        } else{setPrevNumber(number)}
        setNumber('0')
    }

    const divideOperation=()=>{
        setLastNumber();
        lastOperation.current=Operator.divide;

    }

    const multiplyOperation=()=>{
        setLastNumber();
        lastOperation.current=Operator.multiply;


    }
    const subtractOperation=()=>{
        setLastNumber();
        lastOperation.current=Operator.subtract;

    }

    const addOperation=()=>{
        setLastNumber();
        lastOperation.current=Operator.add;

    }

    const calculateSubResult=()=>{
        const [firstValue, operation, secondValue]= formula.split(' ');

        const num1 = Number(firstValue)
        const num2 = Number(secondValue) //NaN

        if( isNaN(num2)) return num1;

        switch (operation){

            case Operator.add:
                return num1 + num2;
                
            case Operator.subtract:
                return num1 - num2;

            case Operator.multiply:
                return num1 * num2;

            case Operator.divide:
                return num1 / num2;

                default:
                    throw new Error(`Operation ${ operation }not implemented`)


        }


    }

    const calculateResult=()=>{
        const result =calculateSubResult();
        setFormula(`${result}`)
        lastOperation.current= undefined;
        setPrevNumber('0');
    }

    

    const buildNumber=(numberString:string )=>{
        // verificar si ya existe el punto decimal 
        if(number.includes('.') && numberString==='.') return;

        if (number.startsWith('0') || number.startsWith('-0')){
            if(numberString==='.'){
                return setNumber(number+numberString);
            }
            // evaluar si es otro cero y no hay punto
            if(numberString==='0' && number.includes('.')){
                return setNumber(number+numberString);
            }
            //Evaluar si es diferente de cero, no hay punto y es el primer numero 
            if(numberString!=='0' && !number.includes('.')){
                return setNumber(numberString);
            }
            //evitar el 00000.0000
            if(numberString==='0' && !number.includes('.')){
                return;
            }

        }

        setNumber(number+numberString);
    };

    return{
        //Props
        formula,
        number,
        prevNumber,

        //Methods
        buildNumber,
        clean,
        toggleSing,
        deleteLast,
        divideOperation,
        multiplyOperation,
        subtractOperation,
        addOperation,
        calculateSubResult,
        calculateResult,

    }
}