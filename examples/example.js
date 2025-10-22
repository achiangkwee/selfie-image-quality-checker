import { analyzeSelfie } from "../src/index.js";
import { readPpm } from "../src/ppm.js";

const { width, height, rgba } = readPpm("examples/sample.ppm");
const result = analyzeSelfie(width, height, rgba, 8);
console.log(result);
