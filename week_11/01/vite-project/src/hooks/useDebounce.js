import { useRef } from "react";

export function useDebounce(originalFn){
    const currentClock = useRef();

    const fu = () => {
        clearTimeout(currentClock.current);
        currentClock.current = setTimeout(originalFn, 50)
    }

    return fu
}