import { Pool } from 'pg'; 

const writeDb = new Pool({
    user : 'postgres', 
    password : 'postgres', 
    host : 'localhost',
    port : 5440 , 
    database : 'postgres',
    max : 10
})

const readReplicaDb = new Pool({
    user : 'postgres', 
    password : 'postgres', 
    host : 'localhost',
    port : 5441 , //replica container
    database : 'postgres',
    max : 10
})

export { writeDb , readReplicaDb }
