function suma(a: number, b: number): number {
    return a + b;
}

test("La funcion suma debe devolver la sima correcta", () => {
    expect(suma(2, 3)).toBe(5)
})