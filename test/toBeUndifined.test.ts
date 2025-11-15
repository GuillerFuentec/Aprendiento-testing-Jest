let config: undefined;
function procesar(data: string): undefined {

}

test("Las variables deben ser undifined", () => {
    expect(config).toBeUndefined();
    expect(procesar("")).toBeUndefined();
})