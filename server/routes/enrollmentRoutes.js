const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    message: "Enrollment API Working",
  });
});

router.post("/", (req, res) => {
  res.json({
    message: "Enrollment Created",
    data: req.body,
  });
});

module.exports = router;