export interface WindowTimes {createdAt?: number; modifiedAt?: number; accessedAt?: number}

export const windowTimeFields = ['accessedAt', 'modifiedAt', 'createdAt'] as const;
export type WindowTimeField = typeof windowTimeFields[number];

export function compareWindows(a: WindowTimes & {pinned: boolean}, b: WindowTimes & {pinned: boolean}, field: WindowTimeField): number {
    return Number(b.pinned) - Number(a.pinned) || (b[field] ?? -1) - (a[field] ?? -1);
}

export function readWindowTimes(window: WindowTimes): WindowTimes {
    const times: WindowTimes = {};
    for (const field of windowTimeFields) {
        const value = window[field];
        if (value !== undefined && Number.isSafeInteger(value) && value >= 0 && value <= 8.64e15) times[field] = value;
    }
    return times;
}
