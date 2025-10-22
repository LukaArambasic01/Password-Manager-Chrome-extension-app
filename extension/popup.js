document.getElementById("save").addEventListener("click", async () => {
  const site = document.getElementById("site").value.trim();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const msg = document.getElementById("msg");

  msg.className = "";

  if (!site || !username || !password) {
    msg.textContent = "Please fill all fields.";
    msg.className = "error";
    return;
  }

  try {
    const response = await fetch(
      "https://hoq1anqlcd.execute-api.eu-north-1.amazonaws.com/passwords",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ site, username, password })
      }
    );

    const result = await response.json();
    console.log(result);

    if (response.ok) {
      msg.textContent = `Saved! ID: ${result.id}`;
      msg.className = "success";

      // clearing fields
      document.getElementById("site").value = "";
      document.getElementById("username").value = "";
      document.getElementById("password").value = "";
    } else {
      msg.textContent = `Error: ${result.error}`;
      msg.className = "error";
    }
  } catch (err) {
    msg.textContent = `Error: ${err.message}`;
    msg.className = "error";
  }
});

