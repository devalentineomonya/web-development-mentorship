function addTs(a: number, b: number, c?: number): number {
    return c !== undefined ? a + b + c : a + b;
    
}
addTs("hello",4,5)