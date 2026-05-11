function buscarPlanta(){

    let planta = document.getElementById("plantaInput").value.toLowerCase();

    let resultado = document.getElementById("resultado");

    if(planta == "manzanilla"){
        resultado.innerHTML = `
        <h3>Manzanilla</h3>
        <p>Sirve para dolor estomacal, relajación e inflamación.</p>
        `;
    }

    else if(planta == "eucalipto"){
        resultado.innerHTML = `
        <h3>Eucalipto</h3>
        <p>Ayuda para gripe, tos y congestión nasal.</p>
        `;
    }

    else{
        resultado.innerHTML = `
        <p>No se encontró información.</p>
        `;
    }
}