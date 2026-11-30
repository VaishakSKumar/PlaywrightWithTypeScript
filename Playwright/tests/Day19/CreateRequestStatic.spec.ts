import { test,expect } from "@playwright/test";

const BASE_URL="https://restful-booker.herokuapp.com";


test("Static Create Request",async({request})=>{
    const requestPayload={
    "firstname" : "Jameson",
    "lastname" : "Bourne",
    "totalprice" : 234,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2026-11-21",
        "checkout" : "2026-11-30"
    },
    "additionalneeds" : "Breakfast"
}

const response=await request.post(`${BASE_URL}/booking`,{data:requestPayload})

const responseBody=await response.json();

console.log(responseBody)

expect(responseBody).toHaveProperty("bookingid")
expect(responseBody).toHaveProperty("booking")
expect(responseBody.bookingid).toEqual(expect.any(Number))

const booking=await responseBody.booking;

expect(booking).toMatchObject(requestPayload)
expect(booking.bookingdates).toMatchObject({ checkin: '2026-11-21', checkout: '2026-11-30' })

})