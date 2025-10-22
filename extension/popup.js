document.getElementById("save").addEventListener("click", async () => {
  const site = document.getElementById("site").value;
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (!site || !username || !password) {
    document.getElementById("msg").innerText = "Please fill all fields.";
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
      document.getElementById("msg").innerText = `Saved! ID: ${result.id}`;
    } else {
      document.getElementById("msg").innerText = `Error: ${result.error}`;
    }
  } catch (err) {
    document.getElementById("msg").innerText = `Error: ${err.message}`;
  }
});
