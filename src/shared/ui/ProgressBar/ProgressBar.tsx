import './ProgressBar.css';

type ProgressBarProps = {
    value: number;
    label?: string;
};

export const ProgressBar = ({ value, label }: ProgressBarProps) => {
    const clamped = Math.min(100, Math.max(0, value));
    const percent = Math.round(clamped);

    return (
        <div className="progress">
            {label && (
                <div className="progress__label">
                    <span>{label}</span>
                    <span>{percent}%</span>
                </div>
            )}
            <div
                className="progress__track"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
                aria-label={label ?? 'Прогресс загрузки'}>
                <div className="progress__bar" style={{ width: `${clamped}%` }} />
            </div>
        </div>
    );
};
