function StatusButton ({ isOn, onLabel, offLabel, onClick }) {
    return (
        <button onClick={onClick}>
            {isOn ? onLabel : offLabel}
        </button>
    );
}

export default StatusButton;