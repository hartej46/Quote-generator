import { useState, useEffect } from "react";

const useQuote = () => {
    const [quote, setQuote] = useState('')
    const [refresh, setRefresh] = useState(false);
    
    useEffect(()=>{
        fetch('https://hartejsinghsandhu2806-project.onrender.com/api/quote').then((res) => res.json()).then((res)=>setQuote(res))
    },[refresh])

    const refreshQuote = () => {
        setRefresh(prev => !prev); 
    };
    return { quote, refreshQuote };
};

export default useQuote;