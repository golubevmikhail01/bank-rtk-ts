import {useAppSelector} from "../app/hooks.ts";
import Bank from "./Bank.tsx";
import {getBankName, getRandomIndex, names} from "../utils/constants.ts";
import {useCallback} from "react";

const Balance = () => {
    const balance = useAppSelector(state => state.balance)
    const quote = useAppSelector(state => state.quote)
    const index = getRandomIndex(names.length);
    // const info = (index: number) => getBankName(index);
    const info = useCallback((index: number) => getBankName(index), []);

    console.log(`Rendered Balance component ${index}`)

    return (
        <div className={'text-center text-uppercase'}>
            <Bank info={info} index={index}/>
            <h3 className={'text-5xl text-[whitesmoke]'}>{quote}</h3>
            <h2 className={'text-7xl text-[firebrick]'}>Balance = {balance}</h2>
        </div>
    );
};

export default Balance;