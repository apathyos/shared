export enum Delay {
    ZERO = 0,
    XXS = 75,
    XS = 150,
    S = 250,
    M = 500,
    L = 1000,
    XL = 1500,
    XXL = 2000,
    XXXL = 2500,
}

export enum Level {
    ZERO = 'zero',
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high'
}

export enum Position {
    BEFORE = 'before',
    AFTER = 'after',
}

export enum Direction {
    FORWARD = 'forward',
    BACKWARD = 'backward',
    UPWARD = 'upward',
    DOWNWARD = 'downward',
}

export enum Axis {
    X = 'x',
    Y = 'y'
}

export enum Align {
    START = 'start',
    CENTER = 'center',
    END = 'end'
}

export enum Placement {
    TOP = 'top',
    LEFT = 'left',
    RIGHT = 'right',
    BOTTOM = 'bottom'
}

export type Dispose = () => void;

export type Resolve<T = void> = (value: T) => void;
export type Reject<T = unknown> = (reason: T) => void;
