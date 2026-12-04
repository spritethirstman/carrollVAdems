import express from "express";
import cors from "cors";
import pool from "./db.js";

const app = express();

app.use(cors());
app.use(express.json());

// Test database connection
app.get("/api/members", async (req, res) => {
  try {
    const result = await pool.query("SELECT * from members ORDER BY lname, fname");
    res.status(200).json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "ERROR ERROR ERROR!!!" });
  }
});
app.post("/api/addmember", async (req, res) => {
  const { fname, lname, street, city, zip, email, phone } = req.body;
  try {
    const result = await pool.query(
      `
      INSERT INTO MEMBERS 
      (fname, lname, street, city, zip, phone, email)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      `,
      [fname, lname, street, city, zip, phone, email]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database connection failed" });
  }
});
app.put("/api/editmember", async (req, res) => {
  const { memberid, fname, lname, street, city, zip, email, phone, officer, otitle } = req.body;
  // const phone = "+1" + hone; // for testing, editing the db to intl format
  try {
    const result = await pool.query(
      `
      UPDATE MEMBERS 
      SET fname = $1, 
      lname = $2, 
      street = $3, 
      city = $4, 
      zip = $5, 
      phone = $6, 
      email = $7,
      officer = $8,
      otitle = $9
      WHERE memberid = $10
      `,
      [fname, lname, street, city, zip, phone, email, officer, otitle, memberid]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database connection failed" });
  }
});
app.delete("/api/deletemember", async (req, res) => {
  const { memberid } = req.body;
  try {
    const result = await pool.query("DELETE from members WHERE memberid = $1 RETURNING *", [
      memberid
    ]);
    res.status(200).json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "ERROR ERROR ERROR!!!" });
  }
});

app.get("/api/requests", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * from requests where filled = false ORDER BY fname, lname"
    );
    res.status(200).json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "ERROR ERROR ERROR!!!" });
  }
});
app.post("/api/makerequest", async (req, res) => {
  const {
    fname,
    lname,
    street,
    city,
    zip,
    email,
    phone,
    mailinglist,
    requested,
    usernotes,
    hood,
    canceled,
    canceledby,
    queued,
    queuedby,
    filled,
    filledby,
    adminnotes
  } = req.body;

  try {
    const result = await pool.query(
      `
      INSERT INTO requests (
        fname, lname, street, city, zip, email, phone,
        mailinglist, requested, usernotes, hood,
        canceled, canceledby, queued, queuedby,
        filled, filledby, adminnotes
      )
      VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9,
        $10, $11, $12, $13, $14, $15, $16, $17, $18
      )
      RETURNING *
      `,
      [
        fname,
        lname,
        street,
        city,
        zip,
        email,
        phone,
        mailinglist,
        requested,
        usernotes,
        hood,
        canceled,
        canceledby,
        queued,
        queuedby,
        filled,
        filledby,
        adminnotes
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database insert failed." });
  }
});
app.put("/api/updaterequest", async (req, res) => {
  const {
    requestid,
    fname,
    lname,
    street,
    city,
    zip,
    email,
    phone,
    mailinglist,
    requested,
    usernotes,
    hood,
    canceled,
    canceledby,
    queued,
    queuedby,
    filled,
    filledby,
    adminnotes
  } = req.body;

  try {
    const result = await pool.query(
      `
      UPDATE requests
      SET
        fname = $1,
        lname = $2,
        street = $3,
        city = $4,
        zip = $5,
        email = $6,
        phone = $7,
        mailinglist = $8,
        requested = $9,
        usernotes = $10,
        hood = $11,
        queued = $12,
        queuedby = $13,
        filled = $14,
        filledby = $15,
        canceled = $16,
        canceledby = $17,
        adminnotes = $18
      WHERE requestid = $19
      RETURNING *
      `,
      [
        fname,
        lname,
        street,
        city,
        zip,
        email,
        phone,
        mailinglist,
        requested,
        usernotes,
        hood,
        queued,
        queuedby,
        filled,
        filledby,
        canceled,
        canceledby,
        adminnotes,
        requestid
      ]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Request not found." });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database update failed." });
  }
});
app.delete("/api/deleterequest", async (req, res) => {
  const { requestid } = req.body;
  try {
    const result = await pool.query("DELETE from requests WHERE requestid = $1", [requestid]);
    res.status(200).json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "ERROR ERROR ERROR!!!" });
  }
});

app.post("/api/plusrequesthistory", async (req, res) => {
  const { requestid, canceled, canceledby, filled, filledby, adminnotes } = req.body;
  let status = "";
  let changedby = "";
  if (filled) {
    status = "filled";
    changedby = filledby;
  } else {
    status = "canceled";
    changedby = canceledby;
  }
  try {
    const result = await pool.query(
      `
      INSERT INTO REQUESTHISTORY 
      (requestid, status, changedby, adminnotes)
      VALUES ($1, $2, $3, $4)
      `,
      [requestid, status, changedby, adminnotes]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database connection failed" });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
