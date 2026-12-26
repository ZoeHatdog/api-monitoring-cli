#!/usr/bin/env node
console.log("API Monitoring CLI");
const args = process.argv.slice(2);
if (args.includes('--help') || args.length === 0) {
    console.log("Usage: api-monitoring <endpoint> [options]");
    console.log("Options:");
    console.log("  --help      Show this help message and exit");
    console.log("  --url       API endpoint URL");
    console.log("  --method    HTTP method (GET, POST, PUT, DELETE)");
    console.log("  --headers   HTTP headers (e.g. 'Content-Type: application/json')");
    console.log("  --body      Request body (e.g. '{\"key\":\"value\"}')");
    console.log("  --timeout   Timeout in milliseconds (default: 5000)");
    console.log("  --interval  Interval in milliseconds (default: 10000)");
    console.log("  --verbose   Show verbose output");
    process.exit(0);
}
const url = args[0];
console.log(`Monitoring URL: ${url}`);
export {};
//# sourceMappingURL=cli.js.map