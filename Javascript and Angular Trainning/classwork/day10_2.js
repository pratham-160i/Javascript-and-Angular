const title = document.querySelector("#title");

// Direct style — quick and dirty
title.style.color = "red";
title.style.backgroundColor = "yellow";   // camelCase, not "background-color"
title.style.fontSize = "32px";

// classList — preferred
title.classList.add("highlight");
title.classList.remove("dim");
title.classList.toggle("active");          // adds if missing, removes if present
console.log(title.classList.contains("active")); 