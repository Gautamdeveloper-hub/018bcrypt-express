  export const handleGet = (req, res) => {
   res.send(` <h2> the username is ${req.params.username} </h2>`)

}