import { boolean } from "drizzle-orm/gel-core";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { randomUUID } from "crypto"

export const user = sqliteTable('user',{
    id: text().primaryKey().$defaultFn(() => randomUUID()),
    email: text().notNull().unique(),
    lastName: text("last_name",{length: 30}).notNull(),
    name: text({length: 30}).notNull(),
    password: text({length: 255}).notNull(),
    isAdmin: boolean("is_admin" ).notNull(),
    createdAt: integer('created_at',{mode:'timestamp'}).$defaultFn(() => new Date()),
})