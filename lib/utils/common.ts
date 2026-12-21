import { Position } from '#types';

export const run = <R>(cb: () => R) => cb();
export const noop = () => null;

export const toMap = <T, K>(values: T[], getKey: (value: T) => K) => new Map(values.map(v => [getKey(v), v]));

export const insertToArray = <T, U>(
    arr: T[],
    items: U | U[],
    position: Position,
    indexOrCb: number | ((item: T) => boolean)
) => {
    const newArr: (T | U)[] = [];
    let targetIdx = typeof indexOrCb !== 'function' ? indexOrCb : -1;
    const isCb = typeof indexOrCb === 'function';
    const itemsToInsert = Array.isArray(items) ? items : [items];

    for (let i = 0; i < arr.length; i++) {
        const arrayItem = arr[i];

        if (isCb && indexOrCb(arrayItem)) {
            targetIdx = i;
        }

        if (i === targetIdx) {
            if (position === Position.BEFORE) {
                newArr.push(...itemsToInsert, arrayItem);
            } else if (position === Position.AFTER) {
                newArr.push(arrayItem, ...itemsToInsert);
            }

            continue;
        }

        newArr.push(arrayItem);
    }

    return newArr;
};

export const getEnumKeyFromValue = (type: object, value: unknown) => {
    return Object.entries(type).find(([_, v]) => v === value)?.[0];
};

export const compareByWeights = (a: number[], b: number[]) => {
    const weightsCount = Math.max(a.length, b.length);

    for (let i = 0; i < weightsCount; i++) {
        const ia = a[i] ?? b[i];
        const ib = b[i] ?? a[i];

        const diff = ia - ib;

        if (diff !== 0) {
            return diff;
        }
    }

    return 0;
};
