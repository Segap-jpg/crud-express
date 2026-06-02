const express = require ('express')
const app = express()
const port = 3000

app.use(express.json())
const mahasiswaRoutes = require('./Routes/Mahasiswa.js')
app.use('/api/mahasiswa', mahasiswaRoutes)

app.get('/', (req, res) =>{
    res.json({pesan: 'Server CRUD Aktif!!!' })
})

app.listen(port,() => {
    console.log('Server berjalan di port' + port)
})