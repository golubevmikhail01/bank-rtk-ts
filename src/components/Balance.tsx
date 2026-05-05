import {useAppSelector} from "../app/hooks.ts";
import Bank from "./Bank.tsx";
import {getRandomIndex, names} from "../utils/constants.ts";
import {useMemo} from "react";

const Balance = () => {
    const balance = useAppSelector(state => state.balance)
    const quote = useAppSelector(state => state.quote)
    const index = getRandomIndex(names.length);
    // const info = {name: names[index]}
    const info = useMemo(() => ({name: names[index]}), [index])
    console.log(`Rendered Balance component ${index}`)

    return (
        <div className={'text-center text-uppercase'}>
            <Bank info={info}/>
            <h3 className={'text-5xl text-[whitesmoke]'}>{quote}</h3>
            <h2 className={'text-7xl text-[firebrick]'}>Balance = {balance}</h2>
        </div>
    );
};

export default Balance;