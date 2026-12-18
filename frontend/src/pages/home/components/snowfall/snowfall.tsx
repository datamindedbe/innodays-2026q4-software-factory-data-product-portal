import styles from './snowfall.module.scss';

const FLAKES = Array.from({ length: 30 }, (_, i) => ({
    left: `${(i * 37) % 100}%`,
    size: `${0.3 + ((i * 7) % 5) * 0.1}rem`,
    duration: `${8 + ((i * 3) % 7)}s`,
    delay: `${-((i * 5) % 10)}s`,
}));

export function Snowfall() {
    return (
        <div className={styles.snowfall} data-testid="snowfall" aria-hidden="true">
            {FLAKES.map((flake) => (
                <span
                    key={flake.left + flake.delay}
                    className={styles.flake}
                    style={{
                        left: flake.left,
                        width: flake.size,
                        height: flake.size,
                        animationDuration: flake.duration,
                        animationDelay: flake.delay,
                    }}
                />
            ))}
        </div>
    );
}
