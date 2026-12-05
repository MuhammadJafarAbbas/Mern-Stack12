// const jsonString = '{"name":"Ali Abbas","age":18,"city":"Dera Ghazi Khan"}' 
// const jsonObject = JSON.parse(jsonString)//convert JSON string into object
// console.log(jsonObject.name)

// const objectToConvert = {
//     name:"Ali Abbas",
//     age:18
// }

// const json =JSON.stringify(objectToConvert)

// console.log(json)
// console.log(typeof json)





import express from 'express'

const app = express()

app.get('/', (req, res) => {
    res.send('Hello World')
})

app.get('/chicken', (req, res) => {
    res.send('Chicken route is working!')
})

app.get('/bhindi', (req, res) => {
    res.send('Bhindi route is working!')
})

const server = app.listen(3000, () => {
    console.log('Server is running on port 3000')
})

server.on('close', () => {
    console.log('WARNING: Server has been closed!')
})
