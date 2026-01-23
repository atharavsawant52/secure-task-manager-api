const express = require("express");
const { registerValidation, loginValidation } = require("../validators/auth.validator");
const { register, login, getMe } = require("../controllers/auth.controller");
const handleValidationErrors = require("../middlewares/validation.middleware");
const authenticate = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/register", registerValidation, handleValidationErrors, register);
router.post("/login", loginValidation, handleValidationErrors, login);
router.get("/me", authenticate, getMe);

module.exports = router;
