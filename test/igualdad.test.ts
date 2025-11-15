test("comparar valores primitivos con tobe", () => {
    expect(5).toBe(5);
    expect("hola").toBe("hola")
})

test("comparar objetos con toequal", () => {
    const obj1 = { name: "ana" };
    const obj2 = { name: "ana" };

    expect(obj1).toEqual(obj2);
})

test("Negacion con not", () => {
    expect(5).not.toBe(3)
    expect(true).not.toBe(false)
})