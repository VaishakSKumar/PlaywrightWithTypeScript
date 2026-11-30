# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Day19\CreateRequestJson.spec.ts >> JSON File Create Request
- Location: Playwright\tests\Day19\CreateRequestJson.spec.ts:7:5

# Error details

```
Error: expect(received).toMatchObject(expected)

- Expected  - 2
+ Received  + 9

  Object {
-   "checkin": undefined,
-   "checkout": undefined,
+   "additionalneeds": "Breakfast",
+   "bookingdates": Object {
+     "checkin": "2026-11-21",
+     "checkout": "2026-11-30",
+   },
+   "depositpaid": true,
+   "firstname": "Jameson",
+   "lastname": "Bourne",
+   "totalprice": 234,
  }
```

# Test source

```ts
  1  | import { test,expect } from "@playwright/test";
  2  | import { log } from "console";
  3  | import fs from "fs";
  4  | 
  5  | const BASE_URL="https://restful-booker.herokuapp.com";
  6  | 
  7  | test("JSON File Create Request",async({request})=>{
  8  |     const jsonFile="./Playwright/tests/Day19/JsonFile/requestPayload.json"
  9  |     const requestPayload=JSON.parse(fs.readFileSync(jsonFile,"utf-8"))
  10 | 
  11 |     const response=await request.post(`${BASE_URL}/booking`,{data:requestPayload})
  12 | 
  13 |     const responseBody=await response.json();
  14 |     console.log(responseBody);
  15 |     
  16 |     expect(responseBody).toHaveProperty("bookingid")
  17 |     expect(responseBody).toHaveProperty("booking")
  18 |     expect(responseBody.bookingid).toEqual(expect.any(Number))
  19 | 
  20 |     const booking=await responseBody.booking;
  21 | 
  22 |     expect(booking).toMatchObject({
  23 |     "firstname" : requestPayload.firstname,
  24 |     "lastname" : requestPayload.lastname,
  25 |     "totalprice" : requestPayload.totalprice,
  26 |     "depositpaid" : requestPayload.depositpaid,   
  27 |     "additionalneeds" : requestPayload.additionalneeds
  28 |     })
  29 | 
> 30 |     expect(booking).toMatchObject({
     |                     ^ Error: expect(received).toMatchObject(expected)
  31 |         "checkin" :requestPayload.checkin,
  32 |         "checkout" : requestPayload.checkout
  33 |     })
  34 | 
  35 | })
  36 | 
```