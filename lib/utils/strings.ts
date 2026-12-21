export const getTextOfLines = (args: {
    lines: number;
    text: string;
}) => {
    const { lines, text } = args;

    if (lines <= 0) {
        return '';
    }

    return Array.from({ length: lines }, () => text).join('\n');
};

export const getStringList = <T>(arr: T[], cb: (item: T) => string) => {
    return arr.reduce((acc, item, idx) => {
        return acc + (idx > 0 ? ', ' : '') + cb(item);
    }, '');
};
