import fs from 'fs';
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import axios from 'axios';
import * as cheerio from 'cheerio';
	
const argv = yargs(hideBin(process.argv))
	.option('url', {
		alias: 'u',
		type: 'string',
		description: 'URL of the webpage to scrape',
		demandOption: true // makes it required
	})
	.option('selector', {
		alias: 's',
		type: 'string',
		description: 'CSS selector of the element to extract',
		demandOption: true
	})
	.option('output', {
		alias: 'o',
		type: 'string',
		description: 'Optional file to save the result'
	})
	.help() // adds --help
	.argv;

console.log("Hello from my CLI app!");
console.log("Url:", argv.url);			 // "https://example.com"
console.log("Selector:", argv.selector);	// "h1"
console.log("Output Destination:", argv.output ?? "not provided");		// optional, may be undefined

//fetching: 
const response = await axios.get(argv.url);
const html = response.data;
const $ = cheerio.load(html);
const root = $.root();
function dfs(rt) {
	const returnArray = [];
	function travers(node, hasMatchingAncestor) {
		if ($(node).is(argv.selector)) {
			hasMatchingAncestor = true;
		}
		const children = node.children()
		if (children.length === 0) {
			if (hasMatchingAncestor) {
				// console.log(node.text().trim());
				returnArray.push(node.text().trim())
			}
		} else {
			children.each((i, elem) => {
				travers($(elem), hasMatchingAncestor);
			})
		}
	}
	travers(rt, false);
	return returnArray.filter(elem => elem);	
}
const resultArray = dfs(root);
const outputFile = argv.output;

if (outputFile) {
    fs.writeFileSync(outputFile, resultArray.join('\n'), 'utf-8');
    console.log(`Saved output to ${outputFile}`);
} else {
	console.log(resultArray);
}