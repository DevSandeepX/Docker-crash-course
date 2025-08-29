import { UserTable } from "./drizzle/schema.js";
import { db } from "./drizzle/db.js";

async function main() {
    try {
        // insert user
        await db.insert(UserTable).values({ name: "Sandeep" });

        // select all users
        const allUser = await db.select().from(UserTable);
        console.log(allUser);
    } catch (err) {
        console.error("Error:", err);
    }
}

main();
