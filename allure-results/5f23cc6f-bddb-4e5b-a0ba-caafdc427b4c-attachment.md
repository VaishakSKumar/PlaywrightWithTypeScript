# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Day20\Chaining.spec.ts >> Chain Of Method
- Location: Playwright\tests\Day20\Chaining.spec.ts:10:5

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | import fs from "fs";
  3  | 
  4  | 
  5  | function readJson(filePath: string) {
  6  |     const readFile = fs.readFileSync(filePath, "utf-8");
  7  |     return JSON.parse(readFile);
  8  | }
  9  | 
  10 | test("Chain Of Method", async ({ request }) => {
  11 |     const BASE_URL = "https://restful-booker.herokuapp.com";
  12 |     const postFilePath = "./Playwright/tests/Day20/POST.json";
  13 |     const postTokenFilePath = "./Playwright/tests/Day20/POST_Token.json";
  14 |     const putFilePath = "./Playwright/tests/Day20/PUT.json";
  15 |     const patchFilePath = "./Playwright/tests/Day20/PATCH.json";
  16 | 
  17 |     //POST REQUEST
  18 |     const requestBody = readJson(postFilePath)
  19 |     const response = await request.post(`${BASE_URL}/booking`, {
  20 |         data: requestBody
  21 |     })
  22 |     expect(response.ok()).toBeTruthy();
  23 |     const responseBody = await response.json()
  24 |     console.log("POST Response Body:", responseBody);
  25 |     const bookingID = responseBody.bookingid;
  26 | 
  27 |     //GET Request
  28 |     const responseGet = await request.get(`${BASE_URL}/booking/${bookingID}`)
  29 |     expect(responseGet.ok()).toBeTruthy();
  30 |     const responseBodyGet = await responseGet.json()
  31 |     console.log("GET Response Body:", responseBodyGet);
  32 | 
  33 |     //POST Request Token
  34 |     const requestBodyPOSTToken = readJson(postTokenFilePath)
  35 |     const responsePOSTToken = await request.post(`${BASE_URL}/auth`, {
  36 |         data: requestBodyPOSTToken
  37 |     })
  38 |     expect(responsePOSTToken.ok()).toBeTruthy();
  39 |     const responseBodyPOSTToken = await responsePOSTToken.json()
  40 |     console.log("POST Token Response Body:", responseBodyPOSTToken);
  41 |     const postToken = responseBodyPOSTToken.token;
  42 |     console.log("POST Token Body:", postToken);
  43 | 
  44 |     //PATCH
  45 |     const requestBodyPATCH = readJson(patchFilePath)
  46 |     const responsePATCH = await request.post(`${BASE_URL}/booking/${bookingID}`, {
  47 |         headers:{
  48 |             ContentType: "application/json",
  49 |             Cookie:`token=${postToken}`
  50 |         },
  51 |         data: requestBodyPATCH
  52 |     })
> 53 |     expect(responsePATCH.ok()).toBeTruthy();
     |                                ^ Error: expect(received).toBeTruthy()
  54 |     const responseBodyPatch = await responsePATCH.json()
  55 |     console.log("PATCH Response Body:", responseBodyPatch);
  56 |     
  57 | })
```