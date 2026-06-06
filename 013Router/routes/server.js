import { Router } from "express";
import path from "path";

const router = Router();

router.post("/contact", (req, res) => {
  console.log(req.body);
  res.redirect("/");
});

router.use((req, res) => {
  res.status(404).sendFile(path.join(import.meta.dirname, "views", "404.html"));
  // res.status(500).send("Internal server error");
});

export const severRouter = router;
