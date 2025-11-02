const express = require('express');
const app = express();
const PORT = 3000;
const db = require('./models');

app.use(express.json());
app.use(express.urlencoded({ 
    extended: false 
})
);

app.listen(PORT, () => {
    console.log("Server started on port 3000");
});

db.sequelize.sync()
    .then((result) => {
        app.listen(3000, () => {
            console.log("Server started");
        })
        })
        .catch((err) => {
            console.log(err);
        });

app.post("/pegawai", async(req, res)=>{
    const data = req.body;
    try{
        const pegawai = await db.Pegawai.create(data);
        res.send(pegawai);
    } catch(err){
        res.send(err);
    }
})

app.get("/pegawai", async(req, res)=>{
    try{
        const pegawai = await db.Pegawai.findAll();
        res.send(pegawai);
    } catch(err){
        res.send(err);
    }
})

app.put("/pegawai/:id", async(req, res)=>{
    const id = req.params.id;
    const data = req.body;

    try{
        const pegawai = await db.Pegawai.findByPk(id);
        if (!pegawai){
            return res.status(404).send({message : "pisang tidak tersedia"});
        }
        await pegawai.update(data);
        res.send({ message: "pisang berhasil diupdate", pegawai});
    } catch(err){;
        res.status(500).send(err);
    }
})

app.delete("/pegawai/:id", async(req, res)=>{
    const id = req.params.id;

    try{
        const pegawai = await db.Pegawai.findByPk(id);
        if (!pegawai){
            return res.status(404).send({message : "pisang tidak tersedia"});
        }
        await pegawai.destroy();
        res.send({ message: "pisang berhasil dihapus"});
    } catch(err){;
        res.status(500).send(err);
    }
})