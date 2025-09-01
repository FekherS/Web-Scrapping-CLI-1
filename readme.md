# My CLI Scraper

A simple Node.js CLI application to scrape text content from a webpage using a CSS selector.  

---

## **Installation**

1. Clone the repository:
```bash
git clone <your-repo-url>
cd my-cli-app
```
2. Install dependencies:
```bash
npm install
```
## **Usage**
```bash
node index.js --url <URL> --selector <CSS_SELECTOR> [--output <FILE>]
```

### Options
- `-u, --url` → URL of the webpage to scrape (required)  
- `-s, --selector` → CSS selector of the element to extract (required)  
- `-o, --output` → Optional file to save the results

### Example

```bash
node index.js -u https://example.com -s div
node index.js -u https://example.com -s div -o results.txt
node index.js -u https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach -s h2 -o text.txt
```

### Notes
- Only leaf nodes under matching ancestors are extracted.
- Duplicate text is automatically removed.
- Works for tag names, classes, IDs, or complex CSS selectors.

## Shoutout

Inspired by [roadmap.sh Full-Stack Roadmap](https://roadmap.sh/full-stack).

This project uses the following Node.js modules:

- **axios** – for fetching webpage HTML  
- **cheerio** – for parsing HTML and querying elements  
- **yargs** – for parsing CLI arguments
