function buscarUsuario(id: number): null | number {
    if (id > 1) {
        return null;
    }
    return 1
}

test("Usuario no encontrado por ser null", () => {
    expect(buscarUsuario(3)).toBeNull()
})