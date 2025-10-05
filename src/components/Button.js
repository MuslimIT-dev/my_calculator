import './Button.css';

export default function Button({ label, onClick }){
    return(
        <button className="btn" onClick={() => onClick(label)}>
            {label}
        </button>
    );
}