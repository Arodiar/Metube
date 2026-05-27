const LEADING_ZERO_FORMAT = new Intl.NumberFormat(
    undefined, {
    minimumIntegerDigits: 2,
}
)
export const formatDuration = (duration: number) => {
    const hours = Math.floor(duration / 60 / 60)
    const minutes = Math.floor((duration - hours * 60 * 60) / 60)
    const seconds = duration % 60
    if (hours > 0) {
        return `${minutes}:${LEADING_ZERO_FORMAT.format(
            minutes
        )}:${LEADING_ZERO_FORMAT.format(seconds)}`
    }
    return `${minutes}:${LEADING_ZERO_FORMAT.format(seconds)}`
}