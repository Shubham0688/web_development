const marks = [78, 85, 92, 67, 88];

function calculateAverage(values) {
    if (!Array.isArray(values) || values.length === 0) {
        return "No values available";
    }

    if (!values.every(Number.isFinite)) {
        return "Array must contain only valid numbers";
    }

    const total = values.reduce((sum, mark) => sum + mark, 0);
    return total / values.length;
}

console.log("Average marks:", calculateAverage(marks));
