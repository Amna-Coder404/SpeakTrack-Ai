// One place for the levels. Change the numbers here and both screens update.
export const LEVELS = [
    { name: 'Beginner', min: 0 },
    { name: 'Good', min: 50 },
    { name: 'Great', min: 85 },
];

export const levelOf = (score) => {
    let i = 0;
    LEVELS.forEach((l, idx) => {
        if (score >= l.min) i = idx;
    });
    const next = LEVELS[i + 1];
    return {
        name: LEVELS[i].name,
        next: next ? { name: next.name, left: next.min - score } : null,
    };
};