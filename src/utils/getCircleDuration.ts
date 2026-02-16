export const getCircleDuration = (): number => {
    const raw = getComputedStyle(document.documentElement)
        .getPropertyValue('--circle-transition-duration')
        .trim();

    if (raw.endsWith('ms')) return parseFloat(raw);
    if (raw.endsWith('s')) return parseFloat(raw) * 1000;
    return 600;
};
