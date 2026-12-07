# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Day20\Chaining.spec.ts >> Chain Of Method
- Location: Playwright\tests\Day20\Chaining.spec.ts:10:5

# Error details

```
SyntaxError: Unexpected token 'I', "Internal S"... is not valid JSON
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | import fs from "fs";
  3  | 
  4  | 
  5  | function readJson(filePath: any) {
  6  |     const readFile = fs.readFileSync(filePath, "utf-8");
  7  |     const requestBody = JSON.parse(readFile);
  8  | }
  9  | 
  10 | test("Chain Of Method", async ({ request }) => {
  11 |     const BASE_URL = "https://restful-booker.herokuapp.com";
  12 |     const postFilePath = "./Playwright/tests/Day20/POST.json";
  13 |     const postTokenFilePath = "./Playwright/tests/Day20/POST_Token.json";
  14 |     const putFilePath = "./Playwright/tests/Day20/PUT.json";
  15 |     const patchFilePath = "./Playwright/tests/Day20/PATCH.json";
  16 | 
  17 |     const requestBody = readJson(postFilePath)
  18 |     const response = await request.post(`${BASE_URL}/booking`, {
  19 |         data: requestBody
  20 |     })
> 21 |     const responseBody = await response.json()
     |                          ^ SyntaxError: Unexpected token 'I', "Internal S"... is not valid JSON
  22 |     console.log("POST Response Body:", responseBody);
  23 | })
```