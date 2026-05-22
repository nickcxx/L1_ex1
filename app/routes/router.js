const express = require("express");
const router = express.Router();


router.get("/", (req, res) => {
    res.render("pages/index",{"resultado":null, "valores":{"idade":""}});
})

router.post("/classificar", (req, res) => {

    let idade = parseInt(req.body.idade);
    let categoria = "Não classificado";

    if (idade >= 5 && idade <= 7) {
         categoria = "Infantil A";
    } else if (idade >= 8 && idade <= 10) {
         categoria = "Infantil B";
    } else if (idade >= 11 && idade <= 13) {
         categoria = "Juvenil A";
    } else if (idade >= 14 && idade <= 17) {
         categoria = "Juvenil B";
    } else if (idade >= 18) {
         categoria = "Senior";
    }

    let objJson = {"categoria":categoria}
    res.render("pages/index", {"resultado":objJson, "valores":{"idade":req.body.idade}})

})





module.exports = router;