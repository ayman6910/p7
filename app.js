// TypeScript function to generate Fibonacci series
function fibonacci(n) {
    var series = [0, 1];
    for (var i = 2; i < n; i++) {
        series[i] = series[i - 1] + series[i - 2];
    }
    return series;
}
// How many numbers you want
var count = 10;
// Generate Fibonacci series
var result = fibonacci(count);
// Print the output
console.log("Fibonacci series of ".concat(count, " numbers:"), result);
