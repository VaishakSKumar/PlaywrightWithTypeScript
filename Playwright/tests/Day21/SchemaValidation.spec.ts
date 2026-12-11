import { test,expect  } from "@playwright/test";
import { request } from "node:http";
import Ajv from "ajv";

test("Schema Validation",async({request})=>{
    const BASE_URL="https://mocktarget.apigee.net//json"

    const response=await request.get(BASE_URL);
    const responseBody=await response.json();
    console.log(responseBody);
    
})