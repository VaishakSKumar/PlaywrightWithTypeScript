import { faker } from "@faker-js/faker";
import { test, expect } from "@playwright/test";
import fs from "fs";
import { DateTime } from "luxon";

const BASE_URL = "https://restful-booker.herokuapp.com";

test("Create a Faker Request", async ({ request }) => {
    const firstname = faker.person.firstName();
    const lastname = faker.person.lastName();
    const totalprice = faker.number.int({ min: 100, max: 500 });
    const depositpaid = faker.datatype.boolean();
    const checkinDate = DateTime.now().toFormat("yyyy-MM-dd");
    const checkOutDate = DateTime.now().plus({ days: 5 }).toFormat("yyyy-MM-dd");
    const additionalneeds = faker.word.words({ count: 1 })

    const requestPayload = {
        "firstname": firstname,
        "lastname": lastname,
        "totalprice": totalprice,
        "depositpaid": depositpaid,
        "bookingdates": {
            "checkin": checkinDate,
            "checkout": checkOutDate
        },
        "additionalneeds": additionalneeds
    }

    const response = await request.post(`${BASE_URL}/booking`, { data: requestPayload });
    //expect(response.ok()).toBeTruthy();
    const responseBody = await response.json()
    console.log(responseBody);
    expect(responseBody).toHaveProperty("bookingid");
    expect(responseBody.booking).toMatchObject(requestPayload);
    expect(responseBody.booking.bookingdates).toMatchObject(requestPayload.bookingdates);


})