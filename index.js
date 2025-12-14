#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const resumePath = path.join(__dirname, 'resume1.txt');

try {
  const resumeContent = fs.readFileSync(resumePath, 'utf8');
  
  console.log(resumeContent);
} catch (error) {
  console.error('Error reading resume file:', error.message);
  process.exit(1);
}
