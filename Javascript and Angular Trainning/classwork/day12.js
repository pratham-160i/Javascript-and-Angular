try {
  const data = JSON.parse('{"name":"Priya"');   // missing closing brace
  console.log(data);
} catch (err) {
  console.log("Couldn't parse:", err.message);
}
console.log("App keeps running");

// With finally
function readConfig() {
  try {
    return JSON.parse(rawConfig);
  } catch (err) {
    console.log("Falling back to defaults");
    return { theme: "light" };
  } finally {
    console.log("Config attempt finished");
  }
}