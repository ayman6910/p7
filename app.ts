// TypeScript function to generate Fibonacci series
function fibonacci(n: number): number[] {
    let series: number[] = [0, 1];

    for (let i = 2; i < n; i++) {
        series[i] = series[i - 1] + series[i - 2];
    }

    return series;
}

// How many numbers you want
let count: number = 10;

// Generate Fibonacci series
let result: number[] = fibonacci(count);

// Print the output
console.log(`Fibonacci series of ${count} numbers:`, result);
