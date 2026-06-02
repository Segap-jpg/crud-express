const express = require('express')
const router = express.Router()
const {mahasiswa, getNextId} = require('..dataMahasiswa')

router.get('/', (req, res) => {
    res.json({
        success: true,
        total: mahasiswa.legth,
        data: mahasiswa
    })
})

router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const mhs = mahasiswa.find(m => m.id === id)

    if (!mhs){
        return res.status(404).json({
            success: false,
            pesan: 'Mahasiswa tidak ditemukan'
        })
    }

    res.json({ success: true, data: mhs})
})

router.post('/', (req, res) => {
    const {nama, nim, jurusan} = req.body
    if(!nama || !nim || !jurusan){
        return res.status(400).json({
            succes: false,
            pesan: 'nama, nim, dan jurusan wajib diisi'
        })
    }
    const mhsBaru = {
        id: getNextId(),
        nama,
        nim,
        jurusan
    }
    mahasiswa.push(mhsBaru)
    res.status(201).json({
        succes: true,
        pesan: 'Mahasiswa berasil ditambahkan',
        data: mhsBaru
    })
})

router.put('/:id', (req,res) => {
    const id = parseInt(req.params.id)
    const idx = mahasiswa.findIndex(m => m.id === id)

    if(idx === -1) {
        return res.status(404).json({
            succes: false,
            pesan: 'Mahasiswa tidak ditemukan'
        })
    }
    const {nama, nim, jurusan} = req.body

    if(nama) mahasiswa [idx].nama = nama
    if(nim) mahasiswa [idx].nim = nim
    if(jurusan) mahasiswa[idx].jurusan = jurusan

    res.json({
        succes: true,
        pesan: 'Data berhasil diupdate',
        data: mahasiswa[idx]
    })
})

router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id)

    const idx = mahasiswa.findIndex(m => m.id === id)

    if (idx === -1) {
        return res.status(404).json({
            success: false,
            pesan: 'Mahasiswa tidak ditemukan'
        })
    }

    const dihapus = mahasiswa.splice(idx, 1)

    res.json({
        succes: true,
        pesan: 'Data berhasil dihapus',
        data: dihapus[0]
    })
})

module.exports = router