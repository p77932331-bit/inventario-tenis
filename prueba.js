const dns = require("node:dns");

dns.resolveSrv(
  "_mongodb._tcp.cluster0.5u9e3za.mongodb.net",
  (err, addresses) => {
    if (err) {
      console.error("ERROR:", err);
    } else {
      console.log("OK:", addresses);
    }
  }
);