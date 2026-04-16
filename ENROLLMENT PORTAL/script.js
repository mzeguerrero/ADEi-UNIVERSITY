document.addEventListener("DOMContentLoaded", () => {

    const undergrad = document.getElementById("lvl-undergrad");
    const grad = document.getElementById("lvl-grad");

    const ug = document.querySelectorAll("#group-undergrad-cea, #group-undergrad-ccs, #group-undergrad-cbe, #group-undergrad-coa");
    const g = document.querySelectorAll("#group-grad-doc, #group-grad-master");

    const prog = document.getElementById("prog");

    function update() {
        if (grad.checked) {
            ug.forEach(e => e.style.display = "none");
            g.forEach(e => e.style.display = "block");
        } else {
            ug.forEach(e => e.style.display = "block");
            g.forEach(e => e.style.display = "none");
        }

        prog.value = "";
    }

    undergrad.addEventListener("change", update);
    grad.addEventListener("change", update);

    // LIMITS
    document.getElementById("mobile").maxLength = 11;

    document.getElementById("genave").addEventListener("input", (e) => {
        if (e.target.value.length > 2) {
            e.target.value = e.target.value.slice(0,2);
        }
    });

    document.getElementById("shs-year").addEventListener("input", (e) => {
        if (e.target.value.length > 4) {
            e.target.value = e.target.value.slice(0,4);
        }
    });

});