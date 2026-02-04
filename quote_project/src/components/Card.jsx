import useQuote from "../hook/GetQuote";
import './Card.css'

const Card = () => {
    const {quote, refreshQuote} = useQuote();

    return (
        <div className="card">
            <p>{quote ? quote.quote : "Loading..."}</p>
            <span>{quote ? '-'+quote.author : ''}</span>
       
            <button className="button" onClick={refreshQuote}>
                Refresh 
            </button>
        </div>
    );
};

export default Card;