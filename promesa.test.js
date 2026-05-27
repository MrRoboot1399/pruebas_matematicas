function obtenerDatos() {
    return Promise.resolve("Datos recibidos");

}

test('debe retornar datos', async () => {
    const datos = await obtenerDatos();
    expect(datos).toBe("Datos recibidos");

});