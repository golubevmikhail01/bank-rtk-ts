import {useAppSelector} from "../app/hooks.ts";
import Bank from "./Bank.tsx";
import {useRef} from "react";

const Balance = () => {
    const balance = useAppSelector(state => state.balance)
    const quote = useAppSelector(state => state.quote)
    // const info = {name: 'Braavos'}
    const info = useRef({name: 'Braavos'})

    console.log(`Rendered Balance component`)

    return (
        <div className={'text-center text-uppercase'}>
            <Bank info={info}/>
            <h3 className={'text-5xl text-[whitesmoke]'}>{quote}</h3>
            <h2 className={'text-7xl text-[firebrick]'}>Balance = {balance}</h2>
        </div>
    );
};

export default Balance;