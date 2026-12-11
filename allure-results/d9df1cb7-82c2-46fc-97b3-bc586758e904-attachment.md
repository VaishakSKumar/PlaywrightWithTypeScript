# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Day21\fakerAPI.spec.ts >> File Upload API
- Location: Playwright\tests\Day21\fakerAPI.spec.ts:4:5

# Error details

```
Error: apiRequestContext.post: getaddrinfo ENOTFOUND api.escuelajs.co
Call log:
  - → POST https://api.escuelajs.co/api/v1/files/upload
    - user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.8010.12 Safari/537.36
    - accept: */*
    - accept-encoding: gzip,deflate,br
    - content-type: multipart/form-data; boundary=----WebKitFormBoundaryoyjMrLeSPYvm1pIB
    - content-length: 235

```

# Test source

```ts
  1  | import { test,expect } from "@playwright/test";
  2  | import fs from "fs";
  3  | 
  4  | test("File Upload API",async({request})=>{
  5  |     const BASE_URL="https://api.escuelajs.co/api/v1/files/upload";
  6  |     let uploadTextFile=''
> 7  |    const requestPayLoad=await request.post(BASE_URL,{
     |                                       ^ Error: apiRequestContext.post: getaddrinfo ENOTFOUND api.escuelajs.co
  8  |         multipart:{
  9  |             file:{
  10 |                 name:'test1.txt',
  11 |                 mimeType:'text/plain',
  12 |                 buffer:fs.readFileSync("./Playwright/tests/Day21/test1.txt")
  13 |             }
  14 |         }
  15 |     })
  16 | 
  17 |     const response=await requestPayLoad.json()
  18 |     console.log(response);
  19 |     
  20 | })
```