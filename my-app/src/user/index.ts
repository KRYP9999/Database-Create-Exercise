import { Hono } from "hono";
import * as z from 'zod'
import { zValidator } from "@hono/zod-validator";
import db from "../db/index.js";

const userRoutes = new Hono()

type Users = {
    id: Number
    username : string
    firstname : string
    lastname : string
}
 
userRoutes.get('/', async (c) => {
    let sql = 'SELECT *  FROM users'
    let stmt = db.prepare<[],Users>(sql)
    let users : Users[] = stmt.all()
    
    return c.json({ message: "List of users",data : users });
} )


userRoutes.get('/:id',(c) => {
    const { id } = c.req.param()
    let sql = 'SELECT * FROM users WHEAE id = @id'
    let stmt = db.prepare<{id:string},Users> (sql);
    let user = stmt.get({id:id})

    if (!user){
        return c.json({message: 'User not found'},404)
    }
    return c.json({
        message : `User datails tor ID: ${id}`,
        data : user
    })
})
 
export default userRoutes
 
 