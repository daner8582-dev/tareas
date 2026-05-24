function calcularCalor(){

    let T0 = Number(document.getElementById("t0").value);
    let Ts = Number(document.getElementById("ts").value);
    let k = Number(document.getElementById("k").value);
    let t = Number(document.getElementById("t").value);

    let resultado =
        Ts + (T0 - Ts) * Math.exp(-k * t);

    resultado = Math.round(resultado);

    document.getElementById("resultadoCalor")
    .innerText = "Temperatura final: " + resultado;
}

function factorial(n){

    let f = 1;

    for(let i = 1; i <= n; i++){
        f *= i;
    }

    return f;
}

function combinacion(n,r){

    return factorial(n) /
    (factorial(r) * factorial(n-r));
}

function calcularCombinaciones(){

    let n1 = Number(document.getElementById("n1").value);
    let r1 = Number(document.getElementById("r1").value);

    let n2 = Number(document.getElementById("n2").value);
    let r2 = Number(document.getElementById("r2").value);

    let resultado =
        combinacion(n1,r1) *
        combinacion(n2,r2);

    document.getElementById("resultadoComb")
    .innerText =
    "Total: " + resultado;
}